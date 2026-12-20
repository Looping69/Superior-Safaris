import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ZoomIn, Loader2, Folder, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageAssets } from '../imageAssets';

const fallbackGalleryImages = [
  imageAssets['WhatsApp-Image-2024-03-03-at-10.18.23_5d33be47-150x150.jpg'],
  imageAssets['ECJ-PHOTOGRAPHY-461-150x150.jpg'],
  imageAssets['ECJ-PHOTOGRAPHY-456-150x150.jpg'],
  imageAssets['WhatsApp-Image-2024-03-03-at-10.18.23_2abaf8a3-150x150.jpg'],
  imageAssets['ECJ-PHOTOGRAPHY-454-150x150.jpg'],
  imageAssets['ECJ-PHOTOGRAPHY-444-150x150.jpg'],
  imageAssets['4-1024x683.jpg'],
  imageAssets['5-1024x683.jpg'],
  imageAssets['image-16.jpeg'],
  imageAssets['safarisfishing.jpg'],
  imageAssets['hunttailoredbanner.jpg'],
  imageAssets['superiorspecial-5_thumb.jpg']
];

export default function Gallery() {
  const [items, setItems] = useState<{ id?: string; url: string; name?: string; isFolder?: boolean }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [folderHistory, setFolderHistory] = useState<string[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const folderId = folderHistory.at(-1);
    const url = folderId ? `/api/gallery?folderId=${encodeURIComponent(folderId)}` : '/api/gallery';
    setIsLoading(true);
    fetch(url, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Gallery unavailable');
        return response.json();
      })
      .then(data => {
        if (!controller.signal.aborted) setItems(data.items);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setItems(fallbackGalleryImages.map(url => ({ id: url, url })));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [folderHistory]);

  const handleFolderClick = (folderId: string) => {
    setFolderHistory(prev => [...prev, folderId]);
  };

  const handleBackClick = () => {
    setFolderHistory(prev => prev.slice(0, -1));
  };

  return (
    <section id="gallery" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-primary text-3xl md:text-4xl font-bold uppercase mb-6">Our Gallery</h3>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A glimpse into the African bush. Browse through our collection of memories, successful hunts, and the stunning landscapes of Superior African Hunting Safaris.
          </p>
        </div>

        {folderHistory.length > 0 && (
          <div className="mb-6 flex justify-start max-w-7xl mx-auto">
            <button 
              onClick={handleBackClick}
              className="flex items-center gap-2 text-dark hover:text-primary font-bold uppercase text-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>
        )}

        {/* Display Folders as Buttons */}
        {!isLoading && items.filter(item => item.isFolder).length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {items.filter(item => item.isFolder).map((folder, index) => (
              <motion.button
                key={folder.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.3) }}
                onClick={() => handleFolderClick(folder.id!)}
                className="flex items-center gap-2 bg-dark hover:bg-primary text-white border-2 border-transparent hover:border-primary px-6 py-3 font-bold uppercase tracking-widest text-sm transition-all shadow-md group"
              >
                <Folder className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                {folder.name}
              </motion.button>
            ))}
          </div>
        )}

        {!isLoading && items.length === 0 && (
          <p className="text-center text-gray-600">This album is empty.</p>
        )}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.filter(item => !item.isFolder).map((item, index) => (
              <motion.a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                key={item.id || index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
                className="aspect-square overflow-hidden bg-dark relative group cursor-pointer"
              >
                <img 
                  src={item.url} 
                  alt={item.name || `Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <ZoomIn className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300" />
                </div>
              </motion.a>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12 flex justify-center gap-4">
          <Link 
            to="/#contact"
            className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 font-bold uppercase tracking-widest text-sm transition-colors shadow-md"
          >
            Start Your Adventure
          </Link>
          <Link 
            to="/"
            className="inline-block border-2 border-dark text-dark hover:bg-dark hover:text-white px-8 py-3 font-bold uppercase tracking-widest text-sm transition-colors shadow-md"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
