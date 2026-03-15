import { getServerSession } from 'next-auth'
import { redirect, notFound } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import ChatClient from '@/components/chat/ChatClient'

const VALID = ['minecraft', 'ai-dialogue', 'story-shorts']

export async function generateMetadata({ params }: { params: { format: string } }) {
  const labels: Record<string, string> = {
    'minecraft':    'Minecraft Stories',
    'ai-dialogue':  'AI Dialogues',
    'story-shorts': 'Story Shorts',
  }
  return { title: `${labels[params.format] ?? 'Chat'} — Crea` }
}

export default async function ChatPage({ params }: { params: { format: string } }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')
  if (!VALID.includes(params.format)) notFound()

  return (
    <ChatClient
      format={params.format as 'minecraft' | 'ai-dialogue' | 'story-shorts'}
      user={{ id: session.user.id, name: session.user.name, email: session.user.email }}
    />
  )
}
