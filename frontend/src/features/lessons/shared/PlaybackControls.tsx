import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import RestartAltRounded from '@mui/icons-material/RestartAltRounded'
import { IconButton, Tooltip } from '@mui/material'
import type { usePlayback } from './usePlayback'

interface PlaybackControlsProps {
  className: string
  label: string
  duration: number
  durationLabel: string
  step: number | 'any'
  playback: ReturnType<typeof usePlayback>
}

export function PlaybackControls({
  className, label, duration, durationLabel, step, playback,
}: PlaybackControlsProps) {
  return (
    <div className={className}>
      <Tooltip title={playback.isPlaying ? '暂停' : '播放'}>
        <IconButton
          aria-label={playback.isPlaying ? '暂停演示' : '播放演示'}
          onClick={playback.togglePlayback}
        >
          {playback.isPlaying ? <PauseRounded /> : <PlayArrowRounded />}
        </IconButton>
      </Tooltip>
      <input
        aria-label={label}
        type="range"
        min="0"
        max={duration}
        step={step}
        value={playback.time}
        onChange={(event) => playback.seek(Number(event.target.value))}
      />
      <span>{durationLabel}</span>
      <Tooltip title="重新开始">
        <IconButton aria-label="重新开始" onClick={playback.reset}>
          <RestartAltRounded />
        </IconButton>
      </Tooltip>
    </div>
  )
}
