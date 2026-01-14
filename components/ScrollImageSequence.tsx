import React, { useRef, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface ScrollImageSequenceProps {
  images: string[];
  containerHeight?: string; // How tall the component is visually on screen
  scrollLength?: number; // How much "virtual" scroll distance inside the component
  className?: string;
}

export const ScrollImageSequence: React.FC<ScrollImageSequenceProps> = ({
  images,
  containerHeight = "600px",
  scrollLength = 2000,
  className = ""
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadedImages, setLoadedImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Preload images
  useEffect(() => {
    if (!images || images.length === 0) return;

    setIsLoading(true);
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    // We maintain order
    images.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        setProgress(Math.round((loadedCount / images.length) * 100));
        if (loadedCount === images.length) {
          setLoadedImages(imgs); // imgs array is already populated with references
          setIsLoading(false);
        }
      };
      imgs[index] = img;
    });
  }, [images]);

  // Initial draw
  useEffect(() => {
    if (!isLoading && loadedImages.length > 0 && canvasRef.current) {
        renderFrame(0);
    }
  }, [isLoading, loadedImages]);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const img = loadedImages[index];

    if (ctx && img) {
        // "Cover" fit logic for canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }
  }

  const handleScroll = () => {
    if (!containerRef.current || loadedImages.length === 0) return;

    const container = containerRef.current;
    const scrollTop = container.scrollTop;
    const maxScroll = container.scrollHeight - container.clientHeight;

    // Normalize scroll 0 to 1
    const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScroll));

    // Map to frame index
    const frameIndex = Math.min(
      loadedImages.length - 1,
      Math.floor(scrollFraction * (loadedImages.length - 1))
    );

    requestAnimationFrame(() => renderFrame(frameIndex));
  };

  return (
    <div
        ref={containerRef}
        className={`relative overflow-y-auto overflow-x-hidden no-scrollbar bg-gray-100 ${className}`}
        style={{ height: containerHeight }}
        onScroll={handleScroll}
    >
        {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-200 z-20 text-gray-500">
                <Loader2 className="animate-spin mb-2" />
                <span className="text-xs font-bold tracking-widest">{progress}%</span>
            </div>
        )}

        {/* Sticky Canvas Container */}
        <div className="sticky top-0 w-full h-full overflow-hidden">
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
                width={1200}
                height={800}
            />
        </div>

        {/* Scroll Spacer */}
        <div style={{ height: `${scrollLength}px` }}></div>
    </div>
  );
};