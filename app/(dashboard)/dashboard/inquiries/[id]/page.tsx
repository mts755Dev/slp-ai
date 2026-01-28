"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Mail, 
  Phone,
  Calendar,
  MessageSquare,
  User,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Send
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  getInquiryById, 
  updateInquiry, 
  getListingById,
  type Inquiry,
  type Listing 
} from '@/lib/storage'
import { useAuthStore } from '@/lib/store'
import { formatDate, formatCurrency } from '@/lib/utils'
import { toast } from '@/components/ui/use-toast'

export default function InquiryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuthStore()
  
  const [inquiry, setInquiry] = useState<Inquiry | null>(null)
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [replyMessage, setReplyMessage] = useState('')
  const [sending, setSending] = useState(false)
  
  useEffect(() => {
    if (params.id) {
      const found = getInquiryById(params.id as string)
      if (found) {
        setInquiry(found)
        const foundListing = getListingById(found.listingId)
        setListing(foundListing || null)
        
        // Mark as read if new
        if (found.status === 'new') {
          updateInquiry(found.id, { status: 'read' })
        }
      }
      setLoading(false)
    }
  }, [params.id])
  
  const handleReply = async () => {
    if (!replyMessage.trim() || !inquiry) return
    
    setSending(true)
    
    try {
      updateInquiry(inquiry.id, { 
        status: 'replied',
        response: replyMessage,
        respondedAt: new Date().toISOString(),
      })
      
      setInquiry({
        ...inquiry,
        status: 'replied',
        response: replyMessage,
        respondedAt: new Date().toISOString(),
      })
      
      toast({
        title: 'Reply sent!',
        description: 'The buyer has been notified of your response.',
        variant: 'success',
      })
      
      setReplyMessage('')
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
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge variant="gold">New</Badge>
      case 'read':
        return <Badge variant="secondary">Read</Badge>
      case 'replied':
        return <Badge variant="success">Replied</Badge>
      case 'archived':
        return <Badge variant="outline">Archived</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }
  
  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-900" />
      </div>
    )
  }
  
  if (!inquiry) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-navy-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-navy-900 mb-2">Inquiry Not Found</h2>
            <p className="text-navy-600 mb-6">
              This inquiry may have been deleted or archived.
            </p>
            <Link href="/dashboard/inquiries">
              <Button>Back to Inquiries</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Button variant="ghost" onClick={() => router.back()} className="mb-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Inquiries
        </Button>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-display font-bold text-navy-900">
            Inquiry from {inquiry.buyerName}
          </h1>
          {getStatusBadge(inquiry.status)}
        </div>
        <p className="text-navy-600 mt-1 flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Received {formatDate(inquiry.createdAt)}
        </p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Original message */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-navy-500" />
                Original Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-navy-100 text-navy-700">
                    {inquiry.buyerName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-navy-900">{inquiry.buyerName}</span>
                    <span className="text-sm text-navy-500">
                      {formatDate(inquiry.createdAt)}
                    </span>
                  </div>
                  <p className="text-navy-700 whitespace-pre-wrap">{inquiry.message}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Your response */}
          {inquiry.response && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  Your Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gold-100 text-gold-700">
                      {user?.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-navy-900">{user?.name}</span>
                      <span className="text-sm text-navy-500">
                        {inquiry.respondedAt && formatDate(inquiry.respondedAt)}
                      </span>
                    </div>
                    <p className="text-navy-700 whitespace-pre-wrap">{inquiry.response}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Reply form */}
          {inquiry.status !== 'archived' && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {inquiry.response ? 'Send Another Reply' : 'Reply to Inquiry'}
                </CardTitle>
                <CardDescription>
                  Your response will be sent to the buyer via email
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Write your response..."
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  rows={5}
                />
                <div className="flex justify-end">
                  <Button 
                    variant="gold" 
                    onClick={handleReply}
                    disabled={!replyMessage.trim() || sending}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {sending ? 'Sending...' : 'Send Reply'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Buyer info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Buyer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-navy-100 flex items-center justify-center">
                  <User className="h-4 w-4 text-navy-600" />
                </div>
                <div>
                  <div className="text-sm text-navy-500">Name</div>
                  <div className="font-medium text-navy-900">{inquiry.buyerName}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-navy-100 flex items-center justify-center">
                  <Mail className="h-4 w-4 text-navy-600" />
                </div>
                <div>
                  <div className="text-sm text-navy-500">Email</div>
                  <a 
                    href={`mailto:${inquiry.buyerEmail}`}
                    className="font-medium text-navy-900 hover:text-gold-600"
                  >
                    {inquiry.buyerEmail}
                  </a>
                </div>
              </div>
              
              {inquiry.buyerPhone && (
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-navy-100 flex items-center justify-center">
                    <Phone className="h-4 w-4 text-navy-600" />
                  </div>
                  <div>
                    <div className="text-sm text-navy-500">Phone</div>
                    <a 
                      href={`tel:${inquiry.buyerPhone}`}
                      className="font-medium text-navy-900 hover:text-gold-600"
                    >
                      {inquiry.buyerPhone}
                    </a>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Related listing */}
          {listing && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Related Listing</CardTitle>
              </CardHeader>
              <CardContent>
                <Link 
                  href={`/dashboard/listings/${listing.id}`}
                  className="block p-3 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded bg-navy-200 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-navy-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-navy-900 truncate">{listing.title}</p>
                      <p className="text-sm text-navy-500">
                        {formatCurrency(listing.askingPrice)}
                      </p>
                    </div>
                  </div>
                </Link>
              </CardContent>
            </Card>
          )}
          
          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {inquiry.status !== 'archived' && (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    updateInquiry(inquiry.id, { status: 'archived' })
                    setInquiry({ ...inquiry, status: 'archived' })
                    toast({
                      title: 'Inquiry archived',
                      description: 'This inquiry has been moved to archive.',
                    })
                  }}
                >
                  Archive Inquiry
                </Button>
              )}
              {inquiry.status === 'archived' && (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    updateInquiry(inquiry.id, { status: 'read' })
                    setInquiry({ ...inquiry, status: 'read' })
                    toast({
                      title: 'Inquiry restored',
                      description: 'This inquiry has been restored.',
                    })
                  }}
                >
                  Restore Inquiry
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
