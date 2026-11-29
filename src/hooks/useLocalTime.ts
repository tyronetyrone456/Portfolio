import { useEffect, useState } from 'react'

/** Ticking wall-clock time for a given IANA time zone, formatted HH:MM:SS. */
export function useLocalTime(timeZone: string): string {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone,
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return time
}
