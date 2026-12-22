import { useEffect, useRef, useState } from 'react'

export function useMeetingPlayback(duration: number, increment: number, interval: number) {
  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const timeRef = useRef(0)

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      const next = Math.min(duration, timeRef.current + increment)
      timeRef.current = next
      setTime(next)
      if (next >= duration) setIsPlaying(false)
    }, interval)
    return () => window.clearInterval(timer)
  }, [duration, increment, interval, isPlaying])

  function seek(next: number) {
    setIsPlaying(false)
    timeRef.current = next
    setTime(next)
  }

  function togglePlayback() {
    if (time >= duration) {
      timeRef.current = 0
      setTime(0)
    }
    setIsPlaying((playing) => !playing)
  }

  return { time, isPlaying, seek, togglePlayback, reset: () => seek(0) }
}
