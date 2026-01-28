"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Mail, 
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { useAuthStore, useInquiryStore } from '@/lib/store'
import { getInquiriesBySeller, getListingById, type Inquiry } from '@/lib/storage'
import { formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/use-toast'

export default function InquiriesPage() {
  const { user } = useAuthStore()
  const { updateInquiry, addReply } = useInquiryStore()
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [replyMessage, setReplyMessage] = useState('')
  const [sending, setSending] = useState(false)
  
  useEffect(() => {
    if (user) {
      const userInquiries = getInquiriesBySeller(user.id)
      setInquiries(userInquiries)
      if (userInquiries.length > 0 && !selectedInquiry) {
        setSelectedInquiry(userInquiries[0])
      }
    }
  }, [user])
  
  const handleSelectInquiry = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry)
    if (inquiry.status === 'new') {
      updateInquiry(inquiry.id, { status: 'read' })
      setInquiries(inquiries.map(i => 
        i.id === inquiry.id ? { ...i, status: 'read' } : i
      ))
    }
  }
  
  const handleSendReply = async () => {
    if (!selectedInquiry || !user || !replyMessage.trim()) return
    
    setSending(true)
    
    try {
      addReply(selectedInquiry.id, {
        senderId: user.id,
        senderRole: 'seller',
        message: replyMessage,
      })
      
      // Update local state
      setInquiries(inquiries.map(i => {
        if (i.id === selectedInquiry.id) {
          return {
            ...i,
            status: 'replied',
            replies: [...i.replies, {
              id: crypto.randomUUID(),
              senderId: user.id,
              senderRole: 'seller' as const,
              message: replyMessage,
              createdAt: new Date().toISOString(),
            }]
          }
        }
        return i
      }))
      
      setSelectedInquiry({
        ...selectedInquiry,
        status: 'replied',
        replies: [...selectedInquiry.replies, {
          id: crypto.randomUUID(),
          senderId: user.id,
          senderRole: 'seller',
          message: replyMessage,
          createdAt: new Date().toISOString(),
        }]
      })
      
      setReplyMessage('')
      
      toast({
        title: 'Reply sent!',
        description: 'The buyer has been notified of your response.',
        variant: 'success',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not send reply. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSending(false)
    }
  }
  
  const getStatusBadge = (status: Inquiry['status']) => {
    const variants: Record<Inquiry['status'], { variant: 'gold' | 'secondary' | 'success' | 'default', label: string }> = {
      new: { variant: 'gold', label: 'New' },
      read: { variant: 'secondary', label: 'Read' },
      replied: { variant: 'success', label: 'Replied' },
      archived: { variant: 'default', label: 'Archived' },
    }
    const { variant, label } = variants[status]
    return <Badge variant={variant}>{label}</Badge>
  }
  
  const listing = selectedInquiry ? getListingById(selectedInquiry.listingId) : null
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-navy-900">Inquiries</h1>
        <p className="text-navy-600 mt-1">
          Manage buyer inquiries for your listings
        </p>
      </div>
      
      {inquiries.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <MessageSquare className="h-12 w-12 text-navy-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy-900 mb-2">No inquiries yet</h3>
            <p className="text-navy-600 max-w-md mx-auto">
              When buyers express interest in your listings, their messages will appear here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Inquiry list */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Messages</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-navy-100">
                {inquiries.map((inquiry) => (
                  <button
                    key={inquiry.id}
                    onClick={() => handleSelectInquiry(inquiry)}
                    className={`w-full p-4 text-left hover:bg-navy-50 transition-colors ${
                      selectedInquiry?.id === inquiry.id ? 'bg-navy-50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarFallback className="bg-navy-100 text-navy-700 text-sm">
                          {inquiry.buyerName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-navy-900 truncate">
                            {inquiry.buyerName}
                          </span>
                          {getStatusBadge(inquiry.status)}
                        </div>
                        <p className="text-sm text-navy-600 truncate mt-1">
                          {inquiry.message}
                        </p>
                        <p className="text-xs text-navy-400 mt-1">
                          {formatDate(inquiry.createdAt)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Inquiry detail */}
          <Card className="lg:col-span-2">
            {selectedInquiry ? (
              <>
                <CardHeader className="border-b border-navy-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-navy-100 text-navy-700">
                          {selectedInquiry.buyerName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-navy-900">
                          {selectedInquiry.buyerName}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-navy-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {selectedInquiry.buyerEmail}
                          </span>
                          {selectedInquiry.buyerPhone && (
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {selectedInquiry.buyerPhone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {getStatusBadge(selectedInquiry.status)}
                  </div>
                  
                  {/* Listing reference */}
                  {listing && (
                    <Link 
                      href={`/listings/${listing.id}`}
                      className="flex items-center gap-2 mt-4 p-3 bg-navy-50 rounded-lg hover:bg-navy-100 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="text-xs text-navy-500">Regarding listing:</p>
                        <p className="font-medium text-navy-900 truncate">{listing.title}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-navy-400" />
                    </Link>
                  )}
                </CardHeader>
                
                <CardContent className="p-6">
                  {/* Messages */}
                  <div className="space-y-4 mb-6">
                    {/* Original inquiry */}
                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback className="bg-navy-100 text-navy-700 text-xs">
                          {selectedInquiry.buyerName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-navy-50 rounded-lg p-4">
                          <p className="text-navy-700 whitespace-pre-wrap">
                            {selectedInquiry.message}
                          </p>
                        </div>
                        <p className="text-xs text-navy-400 mt-1">
                          {formatDate(selectedInquiry.createdAt)}
                        </p>
                      </div>
                    </div>
                    
                    {/* Replies */}
                    {selectedInquiry.replies.map((reply) => (
                      <div 
                        key={reply.id} 
                        className={`flex gap-3 ${reply.senderRole === 'seller' ? 'flex-row-reverse' : ''}`}
                      >
                        <Avatar className="h-8 w-8 shrink-0">
                          <AvatarFallback className={`text-xs ${
                            reply.senderRole === 'seller' ? 'bg-gold-100 text-gold-700' : 'bg-navy-100 text-navy-700'
                          }`}>
                            {reply.senderRole === 'seller' 
                              ? user?.name.split(' ').map(n => n[0]).join('')
                              : selectedInquiry.buyerName.split(' ').map(n => n[0]).join('')
                            }
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className={`rounded-lg p-4 ${
                            reply.senderRole === 'seller' ? 'bg-gold-50' : 'bg-navy-50'
                          }`}>
                            <p className="text-navy-700 whitespace-pre-wrap">
                              {reply.message}
                            </p>
                          </div>
                          <p className={`text-xs text-navy-400 mt-1 ${
                            reply.senderRole === 'seller' ? 'text-right' : ''
                          }`}>
                            {formatDate(reply.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Separator className="mb-4" />
                  
                  {/* Reply form */}
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Type your reply..."
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      rows={3}
                    />
                    <div className="flex justify-end">
                      <Button 
                        variant="gold"
                        onClick={handleSendReply}
                        disabled={!replyMessage.trim() || sending}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {sending ? 'Sending...' : 'Send Reply'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="py-16 text-center">
                <MessageSquare className="h-12 w-12 text-navy-300 mx-auto mb-4" />
                <p className="text-navy-600">Select an inquiry to view details</p>
              </CardContent>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
