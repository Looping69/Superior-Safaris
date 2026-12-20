import archive from "./gallery-archive.json" with { type: "json" };

type GalleryEnv = {
  apiKey?: string;
  rootFolderId?: string;
};

type GalleryQuery = {
  folderId?: string;
};

export type GalleryHandlerResult = {
  status: number;
  body: Record<string, unknown>;
};

type GalleryItem = {
  id: string;
  name?: string;
  isFolder: boolean;
  url: string | null;
};

type DriveFile = {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
  webContentLink?: string;
};

export async function handleGalleryRequest(
  queryInput: GalleryQuery,
  env: GalleryEnv,
): Promise<GalleryHandlerResult> {
  const apiKey = env.apiKey?.trim();
  const rootFolderId = env.rootFolderId?.trim();
  const targetFolderId = queryInput.folderId?.trim() || rootFolderId;

  if (!apiKey || !rootFolderId || !targetFolderId) {
    return buildLocalArchiveResponse("CONFIG_MISSING");
  }

  if (!/^[a-zA-Z0-9_-]{1,200}$/.test(targetFolderId)) {
    return { status: 400, body: { error: "Invalid folder ID." } };
  }

  try {
    const query = `'${targetFolderId}' in parents and (mimeType contains 'image/' or mimeType = 'application/vnd.google-apps.folder') and trashed = false`;
    const url =
      "https://www.googleapis.com/drive/v3/files" +
      `?q=${encodeURIComponent(query)}` +
      `&key=${encodeURIComponent(apiKey)}` +
      "&fields=files(id,name,mimeType,thumbnailLink,webContentLink)" +
      "&orderBy=folder,name" +
      "&pageSize=1000" +
      "&includeItemsFromAllDrives=true" +
      "&supportsAllDrives=true";

    const response = await fetch(url, { signal: AbortSignal.timeout(8500) });
    const data = (await response.json()) as {
      error?: { message?: string };
      files?: DriveFile[];
    };

    if (!response.ok || data.error) {
      return buildLocalArchiveResponse("DRIVE_ERROR");
    }

    const items: GalleryItem[] = (data.files || []).map((file) => {
      const isFolder = file.mimeType === "application/vnd.google-apps.folder";
      let imageUrl: string | null = null;

      if (!isFolder) {
        if (file.thumbnailLink) {
          imageUrl = file.thumbnailLink.replace(/=s\d+/, "=s1600");
        } else if (file.webContentLink) {
          imageUrl = file.webContentLink;
        } else {
          imageUrl = `https://drive.google.com/uc?id=${file.id}&export=download`;
        }
      }

      return {
        id: file.id,
        name: file.name,
        isFolder,
        url: imageUrl,
      };
    });

    return {
      status: 200,
      body: {
        items,
        source: "google-drive",
      },
    };
  } catch {
    return buildLocalArchiveResponse("DRIVE_ERROR");
  }
}

function buildLocalArchiveResponse(fallbackReason: "CONFIG_MISSING" | "DRIVE_ERROR") {
  return {
    status: 200,
    body: {
      source: "local-archive",
      fallbackReason,
      items: archive.map((url, i) => ({
        id: `local-${i}`,
        url,
        name: url.split("/").pop(),
        isFolder: false,
      })),
    },
  };
}
