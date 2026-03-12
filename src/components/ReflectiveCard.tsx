import React, { useEffect, useRef, useState } from 'react';
import { Smile, Sparkles, Camera, CheckCircle } from 'lucide-react';

interface ReflectiveCardProps {
  blurStrength?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  overlayColor?: string;
  displacementStrength?: number;
  noiseScale?: number;
  specularConstant?: number;
  grayscale?: number;
  glassDistortion?: number;
  className?: string;
  style?: React.CSSProperties;
}

const ReflectiveCard: React.FC<ReflectiveCardProps> = ({
  blurStrength = 12,
  color = 'white',
  metalness = 1,
  roughness = 0.4,
  overlayColor = 'rgba(255, 255, 255, 0.1)',
  displacementStrength = 20,
  noiseScale = 1,
  specularConstant = 1.2,
  grayscale = 1,
  glassDistortion = 0,
  className = '',
  style = {}
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [streamActive, setStreamActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startWebcam = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('Webcam access is not supported in this browser.');
        return;
      }

      try {
        // Try with ideal constraints first
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              width: { ideal: 640 },
              height: { ideal: 480 },
              facingMode: 'user'
            }
          });
        } catch (e) {
          // Fallback to basic video if ideal constraints fail
          console.warn('Ideal webcam constraints failed, trying fallback:', e);
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStreamActive(true);
          setError(null);
        }
      } catch (err) {
        // Silently handle the error as we provide a visual fallback in the UI
        if (err instanceof Error) {
          if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
            setError('No webcam found on this device.');
          } else if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            setError('Webcam permission denied.');
          } else {
            setError('Webcam unavailable.');
          }
        } else {
          setError('Webcam unavailable.');
        }
      }
    };

    startWebcam();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const baseFrequency = 0.03 / Math.max(0.1, noiseScale);
  const saturation = 1 - Math.max(0, Math.min(1, grayscale));

  const cssVariables = {
    '--blur-strength': `${blurStrength}px`,
    '--metalness': metalness,
    '--roughness': roughness,
    '--overlay-color': overlayColor,
    '--text-color': color,
    '--saturation': saturation
  } as React.CSSProperties;

  return (
    <div
      className={`relative w-[320px] h-[500px] rounded-[20px] overflow-hidden bg-[#1a1a1a] shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.1)_inset] isolate font-sans ${className}`}
      style={{ ...style, ...cssVariables }}
    >
      <svg className="absolute w-0 h-0 pointer-events-none opacity-0" aria-hidden="true">
        <defs>
          <filter id="metallic-displacement" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency={baseFrequency} numOctaves="2" result="noise" />
            <feColorMatrix in="noise" type="luminanceToAlpha" result="noiseAlpha" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={displacementStrength}
              xChannelSelector="R"
              yChannelSelector="G"
              result="rippled"
            />
            <feSpecularLighting
              in="noiseAlpha"
              surfaceScale={displacementStrength}
              specularConstant={specularConstant}
              specularExponent="20"
              lightingColor="#ffffff"
              result="light"
            >
              <fePointLight x="0" y="0" z="300" />
            </feSpecularLighting>
            <feComposite in="light" in2="rippled" operator="in" result="light-effect" />
            <feBlend in="light-effect" in2="rippled" mode="screen" result="metallic-result" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="solidAlpha"
            />
            <feMorphology in="solidAlpha" operator="erode" radius="45" result="erodedAlpha" />
            <feGaussianBlur in="erodedAlpha" stdDeviation="10" result="blurredMap" />
            <feComponentTransfer in="blurredMap" result="glassMap">
              <feFuncA type="linear" slope="0.5" intercept="0" />
            </feComponentTransfer>
            <feDisplacementMap
              in="metallic-result"
              in2="glassMap"
              scale={glassDistortion}
              xChannelSelector="A"
              yChannelSelector="A"
              result="final"
            />
          </filter>
        </defs>
      </svg>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`absolute top-0 left-0 w-full h-full object-cover scale-[1.2] -scale-x-100 z-0 transition-[filter,opacity] duration-700 ${streamActive ? 'opacity-90' : 'opacity-0'}`}
        style={{
          filter:
            'saturate(var(--saturation, 0)) contrast(120%) brightness(110%) blur(var(--blur-strength, 12px)) url(#metallic-displacement)'
        }}
      />

      {/* Fallback Image when webcam is inactive */}
      {!streamActive && (
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop"
          alt="Clinic Fallback"
          referrerPolicy="no-referrer"
          className="absolute top-0 left-0 w-full h-full object-cover scale-[1.2] z-0 opacity-40 transition-opacity duration-700"
          style={{
            filter:
              'saturate(var(--saturation, 0)) contrast(120%) brightness(110%) blur(var(--blur-strength, 12px)) url(#metallic-displacement)'
          }}
        />
      )}

      {/* Fallback / Loading State UI */}
      {!streamActive && (
        <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-zinc-900/40 backdrop-blur-sm text-white p-6 text-center">
          {error ? (
            <div className="bg-black/40 p-4 rounded-xl border border-white/10 backdrop-blur-md">
              <Camera size={32} className="mb-3 mx-auto opacity-50" />
              <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Mirror Mode</p>
              <p className="text-[9px] leading-relaxed opacity-40 uppercase tracking-tighter">{error}</p>
              <p className="text-[8px] mt-2 opacity-30 italic">Showing clinic preview instead</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 border-2 border-white/10 border-t-white/60 rounded-full animate-spin mb-3" />
              <p className="text-[9px] uppercase tracking-widest opacity-40">Initializing...</p>
            </div>
          )}
        </div>
      )}

      {/* Noise Overlay */}
      <div className="absolute inset-0 z-10 opacity-[var(--roughness,0.4)] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%270%200%20200%20200%27%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%3E%3Cfilter%20id%3D%27noiseFilter%27%3E%3CfeTurbulence%20type%3D%27fractalNoise%27%20baseFrequency%3D%270.8%27%20numOctaves%3D%273%27%20stitchTiles%3D%27stitch%27%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20filter%3D%27url(%23noiseFilter)%27%2F%3E%3C%2Fsvg%3E')] mix-blend-overlay" />

      {/* Lighting Gradients */}
      <div className="absolute inset-0 z-20 bg-[linear-gradient(135deg,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0.1)_40%,rgba(255,255,255,0)_50%,rgba(255,255,255,0.1)_60%,rgba(255,255,255,0.3)_100%)] pointer-events-none mix-blend-overlay opacity-[var(--metalness,1)]" />
      <div className="absolute inset-0 rounded-[20px] p-[1px] bg-[linear-gradient(135deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.6)_100%)] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] z-20 pointer-events-none" />

      {/* UI Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 text-[var(--text-color,white)] bg-[var(--overlay-color,rgba(255,255,255,0.05))]">
        <div className="flex justify-between items-center border-b border-white/20 pb-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] px-2 py-1 bg-white/10 rounded border border-white/20">
            <Camera size={14} className={streamActive ? "text-green-400" : "opacity-40"} />
            <span>{streamActive ? 'MIRROR ACTIVE' : 'MIRROR OFFLINE'}</span>
          </div>
          <Sparkles className="opacity-80" size={20} />
        </div>

        <div className="flex-1 flex flex-col justify-end items-center text-center gap-6 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-[0.05em] m-0 mb-2 drop-shadow-md">CHECK YOUR SMILE</h2>
            <p className="text-xs tracking-[0.2em] opacity-70 m-0 uppercase">Ready for your close-up?</p>
          </div>
        </div>

        <div className="flex justify-between items-end border-t border-white/20 pt-6">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] tracking-[0.1em] opacity-60">STATUS</span>
            <span className="flex items-center gap-2 font-mono text-sm tracking-[0.05em]">
              {streamActive ? (
                <>
                  <CheckCircle size={14} className="text-green-400" />
                  LOOKING GOOD
                </>
              ) : (
                <>
                  <div className={`w-2 h-2 rounded-full ${error ? 'bg-red-500' : 'bg-yellow-500 animate-pulse'}`} />
                  {error ? 'UNAVAILABLE' : 'CONNECTING...'}
                </>
              )}
            </span>
          </div>
          <div className="opacity-60">
            <Smile size={32} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReflectiveCard;
