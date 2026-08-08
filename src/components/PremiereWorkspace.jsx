import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, HardDrive, Cpu, Film } from 'lucide-react';
import './PremiereWorkspace.css';

const CLIPS = [
  { id: 1, track: 'V2', title: 'A001_C012_A7S3_RAW.MXF', start: 5, width: 35, type: 'Video Raw', spec: '3840x2160 | 23.976 fps', colorClass: 'clip-video' },
  { id: 2, track: 'V2', title: 'Adjustment Layer [Rec709]', start: 45, width: 45, type: 'Color Grade LUT', spec: 'Kodak 2383 Film Emulation', colorClass: 'clip-adjustment' },
  { id: 3, track: 'V1', title: 'B_ROLL_Establishing.MP4', start: 0, width: 42, type: 'Video Clip', spec: '1920x1080 | 120 fps', colorClass: 'clip-video' },
  { id: 4, track: 'V1', title: 'INTERVIEW_A_Cam.MP4', start: 45, width: 50, type: 'A-Roll Footage', spec: '3840x2160 | 24 fps', colorClass: 'clip-video' },
  { id: 5, track: 'A1', title: 'VO_Narrative_Mixdown.WAV', start: 5, width: 85, type: 'Voice Over', spec: '48kHz | 24-bit Mono', colorClass: 'clip-audio' },
  { id: 6, track: 'A2', title: 'SFX_Cyberpunk_Whoosh.WAV', start: 0, width: 35, type: 'Sound FX', spec: '48kHz | Stereo', colorClass: 'clip-audio' },
  { id: 7, track: 'A2', title: 'BG_Synthwave_Beat.WAV', start: 38, width: 58, type: 'Music Track', spec: '44.1kHz | Stereo', colorClass: 'clip-audio' }
];

export default function PremiereWorkspace() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playheadPercent, setPlayheadPercent] = useState(0);
  const [hoveredClip, setHoveredClip] = useState(null);
  const [timecode, setTimecode] = useState('00:00:00:00');

  const videoRef = useRef(null);
  const rulerRef = useRef(null);
  const playheadIntervalRef = useRef(null);

  // Sync timecode formatting
  const formatTimecode = (seconds, duration = 30) => {
    if (isNaN(seconds) || isNaN(duration)) return '00:00:00:00';
    const totalFrames = Math.floor(seconds * 24);
    const hrs = Math.floor(totalFrames / (3600 * 24));
    const mins = Math.floor((totalFrames % (3600 * 24)) / (60 * 24));
    const secs = Math.floor((totalFrames % (60 * 24)) / 24);
    const frames = totalFrames % 24;

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
  };

  // Sync playhead state while video plays
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const percent = (video.currentTime / video.duration) * 100;
    setPlayheadPercent(percent);
    setTimecode(formatTimecode(video.currentTime));
  };

  // Handle play/pause commands
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const resetPlayhead = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setIsPlaying(false);
    setPlayheadPercent(0);
    setTimecode('00:00:00:00');
  };

  // Scrubbing on ruler click/drag
  const handleScrub = (clientX) => {
    const video = videoRef.current;
    const ruler = rulerRef.current;
    if (!video || !ruler) return;

    const rect = ruler.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));

    video.currentTime = (percentage / 100) * video.duration;
    setPlayheadPercent(percentage);
    setTimecode(formatTimecode(video.currentTime));
  };

  const handleRulerMouseDown = (e) => {
    handleScrub(e.clientX);
    const onMouseMove = (moveEvent) => handleScrub(moveEvent.clientX);
    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  // Keep monitoring play status (e.g. video ending)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setIsPlaying(false);
      setPlayheadPercent(0);
      setTimecode('00:00:00:00');
    };

    video.addEventListener('ended', handleEnded);
    return () => {
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <section id="bts" className="section workspace-section">
      <div className="workspace-header">
        <span className="about-subtitle">Behind The Scenes</span>
        <h2 className="workspace-title">Interactive Editing Room</h2>
      </div>

      <div className="premiere-window">
        {/* Top bar menu mock */}
        <div className="premiere-menu">
          <span>File</span>
          <span>Edit</span>
          <span>Clip</span>
          <span>Sequence</span>
          <span>Marker</span>
          <span>Graphics</span>
          <span>Window</span>
          <span>Help</span>
        </div>

        {/* Top Area: Project Bin + Preview Window */}
        <div className="premiere-panels-top">
          {/* Bin */}
          <div className="panel-project">
            <div className="panel-title">Project: Workspace Assets</div>
            <div className="media-list">
              <div className="media-item">
                <HardDrive size={12} color="var(--accent-1)" />
                <span>A001_C012_A7S3_RAW.mxf (4K)</span>
              </div>
              <div className="media-item">
                <Cpu size={12} color="var(--accent-2)" />
                <span>Rec709_FilmEmulation_LUT.cube</span>
              </div>
              <div className="media-item">
                <Film size={12} color="var(--accent-4)" />
                <span>AUDIO_Narrative_V2.wav</span>
              </div>
            </div>
          </div>

          {/* Monitor */}
          <div className="panel-monitor">
            <div className="panel-title">Program: Timeline Sequence</div>
            <div className="monitor-view">
              <div className="monitor-timecode">{timecode}</div>
              <video
                ref={videoRef}
                className="monitor-video"
                src="https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-41926-large.mp4"
                onTimeUpdate={handleTimeUpdate}
                loop
                muted
                playsInline
              />
            </div>
            
            {/* Monitor Playback controls */}
            <div className="monitor-controls">
              <button className="monitor-btn" onClick={resetPlayhead}>
                <RotateCcw size={14} />
              </button>
              <button className="monitor-btn active" onClick={togglePlay}>
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Volume2 size={12} />
                <span style={{ fontSize: '9px' }}>MUTED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Area: Timeline Panels */}
        <div className="premiere-timeline-panel">
          <div className="timeline-controls-bar">
            <span className="timecode-main">{timecode}</span>
            <span style={{ fontSize: '9px', color: '#606060' }}>TIMELINE SCRUBBER</span>
          </div>

          {/* Core Track Workspace */}
          <div className="timeline-workspace">
            {/* Time Ruler */}
            <div
              ref={rulerRef}
              className="timeline-ruler"
              onMouseDown={handleRulerMouseDown}
            >
              {/* Build ruler markings */}
              {Array.from({ length: 11 }).map((_, idx) => (
                <React.Fragment key={idx}>
                  <div className="ruler-tick" style={{ left: `${idx * 10}%` }} />
                  <div className="ruler-time" style={{ left: `${idx * 10}%` }}>
                    00:00:{String(Math.floor((idx * 30) / 10)).padStart(2, '0')}:00
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* Tracks rows */}
            <div className="timeline-tracks">
              
              {/* Vertical Playhead Line overlay */}
              <div className="timeline-playhead" style={{ left: `${playheadPercent}%` }}>
                <div className="playhead-handle" />
              </div>

              {/* Rows */}
              {['V2', 'V1', 'A1', 'A2'].map((trackName) => (
                <div key={trackName} className="track-row">
                  <div className="track-label">{trackName}</div>
                  <div className="track-content">
                    {CLIPS.filter(c => c.track === trackName).map((clip) => (
                      <div
                        key={clip.id}
                        className={`clip-block ${clip.colorClass}`}
                        style={{ left: `${clip.start}%`, width: `${clip.width}%` }}
                        onMouseEnter={() => setHoveredClip(clip)}
                        onMouseLeave={() => setHoveredClip(null)}
                      >
                        <span>{clip.title}</span>
                        {trackName.startsWith('A') && (
                          // Render nice aesthetic SVG waveforms inside audio clips
                          <svg className="audio-waveform-svg" viewBox="0 0 100 20" preserveAspectRatio="none">
                            <path
                              d="M0,10 L5,3 L10,17 L15,10 L20,2 L25,18 L30,10 L35,6 L40,14 L45,10 L50,1 L55,19 L60,10 L65,7 L70,13 L75,10 L80,3 L85,17 L90,10 L95,8 L100,10"
                              fill="none"
                              stroke="var(--accent-4)"
                              strokeWidth="1"
                            />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* Dynamic Metadata HUD overlay */}
          {hoveredClip && (
            <div className="workspace-clip-hud">
              <div style={{ fontWeight: 700, marginBottom: '2px', color: '#fff' }}>{hoveredClip.title}</div>
              <div>Type: {hoveredClip.type}</div>
              <div>Specs: {hoveredClip.spec}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
