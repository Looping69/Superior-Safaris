import { handleGalleryRequest } from "../lib/gallery.js";

type QueryValue = string | string[] | undefined;

type RequestLike = {
  query?: Record<string, QueryValue>;
  method?: string;
};

type ResponseLike = {
  status: (code: number) => ResponseLike;
  json: (body: unknown) => void;
};

function pickQueryString(value: QueryValue) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method && req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const result = await handleGalleryRequest(
    {
      folderId: pickQueryString(req.query?.folderId),
    },
    {
      apiKey: process.env.GOOGLE_DRIVE_API_KEY,
      rootFolderId: process.env.GOOGLE_DRIVE_FOLDER_ID,
    },
  );

  return res.status(result.status).json(result.body);
}
