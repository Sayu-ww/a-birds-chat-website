export const generateMessageTimestamps = (offsetMinutes = 0): string => {
  const messageDate = new Date(Date.now() + offsetMinutes * 60 * 1000)

  return messageDate.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}
