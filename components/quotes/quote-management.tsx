"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Eye, Mail, Phone } from "lucide-react"
import { ApiService, type Quote } from "@/lib/api"

export function QuoteManagement() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null)

  useEffect(() => {
    loadQuotes()
  }, [])

  const loadQuotes = async () => {
    try {
      setLoading(true)
      const data = await ApiService.getQuotes()
      setQuotes(data)
    } catch (error) {
      console.error("Failed to load quotes:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredQuotes = quotes.filter(
    (quote) =>
      quote.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.customerInfo.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.customerInfo.company.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (selectedQuote) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setSelectedQuote(null)}>
            ← Back to Quotes
          </Button>
          <Badge className={getStatusColor(selectedQuote.status)}>{selectedQuote.status}</Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quote Details</CardTitle>
            <CardDescription>Quote ID: {selectedQuote._id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Customer Information</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Name:</strong> {selectedQuote.customerInfo.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedQuote.customerInfo.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {selectedQuote.customerInfo.phone}
                  </p>
                  <p>
                    <strong>Company:</strong> {selectedQuote.customerInfo.company}
                  </p>
                  <p>
                    <strong>Address:</strong> {selectedQuote.customerInfo.address.street},{" "}
                    {selectedQuote.customerInfo.address.city}, {selectedQuote.customerInfo.address.state}{" "}
                    {selectedQuote.customerInfo.address.zipCode}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Project Details</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Type:</strong> {selectedQuote.projectDetails.projectType}
                  </p>
                  <p>
                    <strong>Timeline:</strong> {selectedQuote.projectDetails.timeline}
                  </p>
                  <p>
                    <strong>Budget:</strong> {selectedQuote.projectDetails.budget}
                  </p>
                  <p>
                    <strong>Description:</strong> {selectedQuote.projectDetails.description}
                  </p>
                  {selectedQuote.projectDetails.specialRequirements && (
                    <p>
                      <strong>Special Requirements:</strong> {selectedQuote.projectDetails.specialRequirements}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Requested Items</h3>
              <div className="space-y-2">
                {selectedQuote.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      {item.selectedColor && <p className="text-sm text-gray-600">Color: {item.selectedColor}</p>}
                      {item.customizations && (
                        <p className="text-sm text-gray-600">Customizations: {item.customizations}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Send Email
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Phone className="h-4 w-4" />
                Call Customer
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Quote Management</h2>
          <p className="text-gray-600">Manage customer quotation requests</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search quotes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center">Loading quotes...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="text-left">
                    <th className="p-4 font-medium">Customer</th>
                    <th className="p-4 font-medium">Company</th>
                    <th className="p-4 font-medium">Project Type</th>
                    <th className="p-4 font-medium">Budget</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Date</th>
                    <th className="p-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredQuotes.map((quote) => (
                    <tr key={quote._id} className="border-b hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <p className="font-medium">{quote.customerInfo.name}</p>
                          <p className="text-sm text-gray-600">{quote.customerInfo.email}</p>
                        </div>
                      </td>
                      <td className="p-4">{quote.customerInfo.company}</td>
                      <td className="p-4 capitalize">{quote.projectDetails.projectType}</td>
                      <td className="p-4">{quote.projectDetails.budget}</td>
                      <td className="p-4">
                        <Badge className={getStatusColor(quote.status)}>{quote.status}</Badge>
                      </td>
                      <td className="p-4">{new Date(quote.createdAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedQuote(quote)}
                          className="flex items-center gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
