"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, FileText, Download, Send, Eye, ArrowLeft, Trash2 } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

interface InvoiceItem {
  id: string
  description: string
  quantity: number
  price: number
}

interface Invoice {
  id: string
  invoiceNumber: string
  clientName: string
  clientEmail: string
  date: string
  dueDate: string
  items: InvoiceItem[]
  status: "draft" | "sent" | "paid"
  total: number
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "1",
      invoiceNumber: "INV-2025-001",
      clientName: "ABC Corp",
      clientEmail: "billing@abccorp.com",
      date: "2025-10-10",
      dueDate: "2025-10-25",
      items: [
        { id: "1", description: "Premium Widget", quantity: 10, price: 299.99 },
        { id: "2", description: "Standard Gadget", quantity: 5, price: 149.99 },
      ],
      status: "sent",
      total: 3749.85,
    },
    {
      id: "2",
      invoiceNumber: "INV-2025-002",
      clientName: "XYZ Industries",
      clientEmail: "accounts@xyzind.com",
      date: "2025-10-12",
      dueDate: "2025-10-27",
      items: [{ id: "1", description: "Office Supplies Kit", quantity: 20, price: 49.99 }],
      status: "paid",
      total: 999.8,
    },
  ])

  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false)
  const [isViewInvoiceOpen, setIsViewInvoiceOpen] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([{ id: "1", description: "", quantity: 1, price: 0 }])

  const handleAddItem = () => {
    setInvoiceItems([...invoiceItems, { id: Date.now().toString(), description: "", quantity: 1, price: 0 }])
  }

  const handleRemoveItem = (id: string) => {
    setInvoiceItems(invoiceItems.filter((item) => item.id !== id))
  }

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setInvoiceItems(
      invoiceItems.map((item) =>
        item.id === id ? { ...item, [field]: field === "description" ? value : Number(value) } : item,
      ),
    )
  }

  const calculateTotal = () => {
    return invoiceItems.reduce((sum, item) => sum + item.quantity * item.price, 0)
  }

  const handleCreateInvoice = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newInvoice: Invoice = {
      id: Date.now().toString(),
      invoiceNumber: `INV-2025-${String(invoices.length + 1).padStart(3, "0")}`,
      clientName: formData.get("clientName") as string,
      clientEmail: formData.get("clientEmail") as string,
      date: formData.get("date") as string,
      dueDate: formData.get("dueDate") as string,
      items: invoiceItems.filter((item) => item.description && item.quantity > 0 && item.price > 0),
      status: "draft",
      total: calculateTotal(),
    }
    setInvoices([...invoices, newInvoice])
    setIsCreateInvoiceOpen(false)
    setInvoiceItems([{ id: "1", description: "", quantity: 1, price: 0 }])
  }

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setIsViewInvoiceOpen(true)
  }

  const handleStatusChange = (invoiceId: string, newStatus: "draft" | "sent" | "paid") => {
    setInvoices(invoices.map((inv) => (inv.id === invoiceId ? { ...inv, status: newStatus } : inv)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200"
      case "sent":
        return "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200"
      case "draft":
        return "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-200"
    }
  }

  const invoiceStats = {
    total: invoices.length,
    draft: invoices.filter((i) => i.status === "draft").length,
    sent: invoices.filter((i) => i.status === "sent").length,
    paid: invoices.filter((i) => i.status === "paid").length,
    totalRevenue: invoices.filter((i) => i.status === "paid").reduce((sum, inv) => sum + inv.total, 0),
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-balance">Invoice Management</h1>
              <p className="text-muted-foreground mt-2 text-pretty leading-relaxed">
                Create and manage professional invoices
              </p>
            </div>
            <Dialog open={isCreateInvoiceOpen} onOpenChange={setIsCreateInvoiceOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Invoice
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Invoice</DialogTitle>
                  <DialogDescription>Generate a professional invoice for your client</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateInvoice} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="clientName">Client Name</Label>
                      <Input id="clientName" name="clientName" placeholder="Enter client name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clientEmail">Client Email</Label>
                      <Input
                        id="clientEmail"
                        name="clientEmail"
                        type="email"
                        placeholder="client@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Invoice Date</Label>
                      <Input id="date" name="date" type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dueDate">Due Date</Label>
                      <Input id="dueDate" name="dueDate" type="date" required />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Invoice Items</Label>
                      <Button type="button" variant="outline" size="sm" onClick={handleAddItem}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Item
                      </Button>
                    </div>

                    {invoiceItems.map((item, index) => (
                      <div key={item.id} className="flex gap-2 items-end">
                        <div className="flex-1 space-y-2">
                          <Label htmlFor={`desc-${item.id}`}>Description</Label>
                          <Input
                            id={`desc-${item.id}`}
                            placeholder="Item description"
                            value={item.description}
                            onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                            required
                          />
                        </div>
                        <div className="w-24 space-y-2">
                          <Label htmlFor={`qty-${item.id}`}>Qty</Label>
                          <Input
                            id={`qty-${item.id}`}
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(item.id, "quantity", e.target.value)}
                            required
                          />
                        </div>
                        <div className="w-32 space-y-2">
                          <Label htmlFor={`price-${item.id}`}>Price</Label>
                          <Input
                            id={`price-${item.id}`}
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.price}
                            onChange={(e) => handleItemChange(item.id, "price", e.target.value)}
                            required
                          />
                        </div>
                        <div className="w-32 space-y-2">
                          <Label>Total</Label>
                          <div className="h-10 flex items-center px-3 border rounded-md bg-muted">
                            ${(item.quantity * item.price).toFixed(2)}
                          </div>
                        </div>
                        {invoiceItems.length > 1 && (
                          <Button type="button" variant="outline" size="icon" onClick={() => handleRemoveItem(item.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <span className="text-lg font-semibold">Total Amount:</span>
                    <span className="text-2xl font-bold">${calculateTotal().toFixed(2)}</span>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Create Invoice
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{invoiceStats.total}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Draft</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-600 dark:text-gray-400">{invoiceStats.draft}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Sent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{invoiceStats.sent}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                  ${invoiceStats.totalRevenue.toFixed(2)}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {invoices.map((invoice) => (
              <Card key={invoice.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{invoice.invoiceNumber}</CardTitle>
                      <CardDescription className="mt-1">
                        {invoice.clientName} • {invoice.clientEmail}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        Date: {new Date(invoice.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Due: {new Date(invoice.dueDate).toLocaleDateString()}
                      </p>
                      <p className="text-2xl font-bold mt-2">${invoice.total.toFixed(2)}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleViewInvoice(invoice)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      {invoice.status === "draft" && (
                        <Button size="sm" onClick={() => handleStatusChange(invoice.id, "sent")}>
                          <Send className="h-4 w-4 mr-2" />
                          Send
                        </Button>
                      )}
                      {invoice.status === "sent" && (
                        <Button size="sm" onClick={() => handleStatusChange(invoice.id, "paid")}>
                          Mark Paid
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {invoices.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No invoices created yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Dialog open={isViewInvoiceOpen} onOpenChange={setIsViewInvoiceOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold">{selectedInvoice.invoiceNumber}</h3>
                  <p className="text-muted-foreground mt-1">
                    Date: {new Date(selectedInvoice.date).toLocaleDateString()}
                  </p>
                </div>
                <Badge className={getStatusColor(selectedInvoice.status)}>{selectedInvoice.status}</Badge>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Bill To:</h4>
                <p>{selectedInvoice.clientName}</p>
                <p className="text-sm text-muted-foreground">{selectedInvoice.clientEmail}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Items:</h4>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        <th className="text-left p-3 text-sm font-medium">Description</th>
                        <th className="text-right p-3 text-sm font-medium">Qty</th>
                        <th className="text-right p-3 text-sm font-medium">Price</th>
                        <th className="text-right p-3 text-sm font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInvoice.items.map((item) => (
                        <tr key={item.id} className="border-t">
                          <td className="p-3">{item.description}</td>
                          <td className="p-3 text-right">{item.quantity}</td>
                          <td className="p-3 text-right">${item.price.toFixed(2)}</td>
                          <td className="p-3 text-right">${(item.quantity * item.price).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t">
                <span className="text-lg font-semibold">Total Amount:</span>
                <span className="text-2xl font-bold">${selectedInvoice.total.toFixed(2)}</span>
              </div>

              <div className="text-sm text-muted-foreground">
                Due Date: {new Date(selectedInvoice.dueDate).toLocaleDateString()}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
