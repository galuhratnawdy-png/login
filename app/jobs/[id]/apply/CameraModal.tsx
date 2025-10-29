"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  onClose: () => void;
  onCapture: (dataUrl: string) => void;
};

export default function CameraModal({ onClose, onCapture }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [loading, setLoading] = useState(true);
  const [gesture, setGesture] = useState<string>("Detecting...");

 
  const loadMediapipe = async () => {
    const libs = [
      { id: "hands-lib", src: "https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js" },
      { id: "camera-lib", src: "https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js" },
      { id: "drawing-lib", src: "https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js" },
    ];

    for (const lib of libs) {
      if (!document.getElementById(lib.id)) {
        await new Promise<void>((resolve) => {
          const script = document.createElement("script");
          script.id = lib.id;
          script.src = lib.src;
          script.async = true;
          script.onload = () => resolve();
          document.body.appendChild(script);
        });
      }
    }
  };

 
  useEffect(() => {
    let camera: any;

    async function initCamera() {
      await loadMediapipe();

      // @ts-ignore
      const hands = new window.Hands({
        locateFile: (file: string) => `/image/${file}`,
      });

      hands.setOptions({
        maxNumHands: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7,
      });

      hands.onResults(onResults);

      try {
        console.log(" Requesting camera access...");
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;

        
        let attempts = 0;
        const attachVideo = setInterval(() => {
          if (videoRef.current) {
            console.log(" Video element ready, attaching stream...");
            videoRef.current.srcObject = stream;
            videoRef.current
              .play()
              .then(() => setLoading(false))
              .catch((err) => console.warn("⚠️ Failed to play:", err));

            // @ts-ignore
            camera = new window.Camera(videoRef.current, {
              onFrame: async () => {
                await hands.send({ image: videoRef.current });
              },
              width: 640,
              height: 480,
            });
            camera.start();
            clearInterval(attachVideo);
          } else if (attempts > 50) {
            clearInterval(attachVideo);
            alert("⚠️ Camera element not found after multiple retries.");
          }
          attempts++;
        }, 100);
      } catch (err) {
        console.error("❌ Camera error:", err);
        alert("Failed to acquire camera feed: " + (err as Error).message);
      }
    }

    initCamera();

    // 🧹 Bersihkan stream saat modal ditutup
    return () => {
      console.log("🛑 Stopping camera...");
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (camera && camera.stop) camera.stop();
    };
  }, []);

 
  const onResults = (results: any) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      // @ts-ignore
      const landmarks = results.multiHandLandmarks[0];
      // @ts-ignore
      window.drawConnectors(ctx, landmarks, window.HAND_CONNECTIONS, {
        color: "#00FF00",
        lineWidth: 3,
      });
      // @ts-ignore
      window.drawLandmarks(ctx, landmarks, { color: "#FF0000", lineWidth: 1 });

      const index = landmarks[8];
      const middle = landmarks[12];
      const ring = landmarks[16];
      const pinky = landmarks[20];

      if (index.y < middle.y && middle.y < ring.y) {
        setGesture("Gesture 1 ✋");
      } else if (index.y < ring.y && ring.y < pinky.y) {
        setGesture("Gesture 2 ✌️");
      } else if (index.y < pinky.y) {
        setGesture("Gesture 3 🤟 - Captured!");
        capturePhoto();
      } else {
        setGesture("Detecting...");
      }
    } else {
      setGesture("Detecting...");
    }
  };

 
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/png");
    onCapture(dataUrl);
  };

  
  const handleClose = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    onClose();
  };

 
  return (
    <div className="fixed inset-0 bg-[#00000090] backdrop-blur-sm flex items-center justify-center z-[100]">
      <div className="bg-white rounded-lg shadow-lg w-[650px] relative p-6 flex flex-col">
        {/* Tombol close */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-6 text-gray-600 hover:text-gray-800 text-xl"
        >
          ×
        </button>

        {/* Header */}
        <div className="mb-4">
          <h2 className="text-[17px] font-semibold text-gray-900">
            Raise Your Hand to Capture
          </h2>
          <p className="text-[13px] text-gray-600">
            We’ll take the photo once your hand pose is detected.
          </p>
        </div>

        {/* Kamera */}
        <div className="relative w-full h-[340px] bg-black flex items-center justify-center overflow-hidden rounded-md">
          {loading ? (
            <p className="text-white text-sm animate-pulse">Loading camera...</p>
          ) : (
            <video ref={videoRef} className="w-full h-full object-cover" />
          )}
          <canvas ref={canvasRef} className="absolute w-full h-full" />
          <span className="absolute bottom-3 right-3 bg-white/30 px-2 py-1 rounded text-white text-sm backdrop-blur">
            {gesture}
          </span>
        </div>

        {/* Footer */}
        <p className="text-[13px] text-gray-700 mt-4 text-center leading-relaxed">
          To take a picture, follow the hand poses in the order shown below.
          The system will automatically capture the image once the final pose is detected.
        </p>

        <div className="flex items-center justify-center gap-5 mt-3">
          <Image src="/image/gesture1.png" alt="Gesture 1" width={50} height={50} className="bg-[#f6f2ee] rounded-md p-2" />
          <span className="text-gray-400 text-xl font-semibold">{">"}</span>
          <Image src="/image/gesture2.png" alt="Gesture 2" width={50} height={50} className="bg-[#f6f2ee] rounded-md p-2" />
          <span className="text-gray-400 text-xl font-semibold">{">"}</span>
          <Image src="/image/gesture3.png" alt="Gesture 3" width={50} height={50} className="bg-[#f6f2ee] rounded-md p-2" />
        </div>
      </div>
    </div>
  );
}
