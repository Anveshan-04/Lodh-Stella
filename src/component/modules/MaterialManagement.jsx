// import React, { useState } from 'react';
// import { Plus, Package, Truck, FileText, Edit, Trash2, Calendar, CheckCircle } from 'lucide-react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Badge } from '@/components/ui/badge';
// import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// const DUMMY_REQUESTS = [
//   {
//     id: '1',
//     materialName: 'Portland Cement',
//     category: 'Construction Materials',
//     quantityRequested: 100,
//     unit: 'bags',
//     urgency: 'High',
//     requestedBy: 'John Smith',
//     department: 'Civil Works',
//     requestDate: '2024-01-22',
//     requiredDate: '2024-01-25',
//     status: 'Approved',
//     supplier: 'Cement Co Ltd',
//     cost: 15000,
//     description: 'Required for foundation work Block A'
//   },
//   {
//     id: '2',
//     materialName: 'Steel Rebar 12mm',
//     category: 'Steel',
//     quantityRequested: 500,
//     unit: 'kg',
//     urgency: 'Medium',
//     requestedBy: 'Sarah Wilson',
//     department: 'Structural',
//     requestDate: '2024-01-21',
//     requiredDate: '2024-01-28',
//     status: 'Pending',
//     supplier: 'Steel Works Ltd',
//     cost: 45000,
//     description: 'For column reinforcement'
//   }
// ];

// const DUMMY_STOCK = [
//   {
//     id: '1',
//     materialName: 'Portland Cement',
//     category: 'Construction Materials',
//     currentStock: 150,
//     minStock: 50,
//     maxStock: 300,
//     unit: 'bags',
//     lastUpdated: '2024-01-22',
//     location: 'Warehouse A',
//     supplier: 'Cement Co Ltd',
//     unitCost: 150
//   },
//   {
//     id: '2',
//     materialName: 'Steel Rebar 12mm',
//     category: 'Steel',
//     currentStock: 1200,
//     minStock: 200,
//     maxStock: 2000,
//     unit: 'kg',
//     lastUpdated: '2024-01-21',
//     location: 'Steel Yard',
//     supplier: 'Steel Works Ltd',
//     unitCost: 90
//   }
// ];

// const CATEGORIES = ['Construction Materials', 'Steel', 'Electrical', 'Plumbing', 'Hardware', 'Safety Equipment'];
// const UNITS = ['bags', 'kg', 'tons', 'meters', 'pieces', 'liters', 'cubic meters'];
// const DEPARTMENTS = ['Civil Works', 'Structural', 'Electrical', 'MEP', 'Quality', 'Safety'];

// export const MaterialManagement = () => {
//   const [requests, setRequests] = useState(DUMMY_REQUESTS);
//   const [stock, setStock] = useState(DUMMY_STOCK);
//   const [activeTab, setActiveTab] = useState('requests');
//   const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
//   const [isStockDialogOpen, setIsStockDialogOpen] = useState(false);
//   const [editingRequest, setEditingRequest] = useState(null);
//   const [editingStock, setEditingStock] = useState(null);
  
//   const [requestForm, setRequestForm] = useState({
//     materialName: '',
//     category: '',
//     quantityRequested: 0,
//     unit: '',
//     urgency: 'Medium',
//     requestedBy: '',
//     department: '',
//     requestDate: '',
//     requiredDate: '',
//     status: 'Pending',
//     supplier: '',
//     cost: 0,
//     description: ''
//   });

//   const [stockForm, setStockForm] = useState({
//     materialName: '',
//     category: '',
//     currentStock: 0,
//     minStock: 0,
//     maxStock: 0,
//     unit: '',
//     location: '',
//     supplier: '',
//     unitCost: 0
//   });

//   const handleRequestSubmit = (e) => {
//     e.preventDefault();
//     if (editingRequest) {
//       setRequests(requests.map(req => 
//         req.id === editingRequest.id ? { ...req, ...requestForm } : req
//       ));
//       setEditingRequest(null);
//     } else {
//       const newRequest = {
//         id: Date.now().toString(),
//         ...requestForm
//       };
//       setRequests([...requests, newRequest]);
//     }
//     setRequestForm({
//       materialName: '',
//       category: '',
//       quantityRequested: 0,
//       unit: '',
//       urgency: 'Medium',
//       requestedBy: '',
//       department: '',
//       requestDate: '',
//       requiredDate: '',
//       status: 'Pending',
//       supplier: '',
//       cost: 0,
//       description: ''
//     });
//     setIsRequestDialogOpen(false);
//   };

//   const handleStockSubmit = (e) => {
//     e.preventDefault();
//     if (editingStock) {
//       setStock(stock.map(item => 
//         item.id === editingStock.id ? { ...item, ...stockForm, lastUpdated: new Date().toISOString().split('T')[0] } : item
//       ));
//       setEditingStock(null);
//     } else {
//       const newStock = {
//         id: Date.now().toString(),
//         ...stockForm,
//         lastUpdated: new Date().toISOString().split('T')[0]
//       };
//       setStock([...stock, newStock]);
//     }
//     setStockForm({
//       materialName: '',
//       category: '',
//       currentStock: 0,
//       minStock: 0,
//       maxStock: 0,
//       unit: '',
//       location: '',
//       supplier: '',
//       unitCost: 0
//     });
//     setIsStockDialogOpen(false);
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'Delivered': return 'bg-success text-success-foreground';
//       case 'Ordered': return 'bg-info text-info-foreground';
//       case 'Approved': return 'bg-primary text-primary-foreground';
//       case 'Pending': return 'bg-warning text-warning-foreground';
//       default: return 'bg-secondary text-secondary-foreground';
//     }
//   };

//   const getUrgencyColor = (urgency) => {
//     switch (urgency) {
//       case 'High': return 'bg-destructive text-destructive-foreground';
//       case 'Medium': return 'bg-warning text-warning-foreground';
//       case 'Low': return 'bg-success text-success-foreground';
//       default: return 'bg-secondary text-secondary-foreground';
//     }
//   };

//   const getStockStatus = (item) => {
//     if (item.currentStock <= item.minStock) return { status: 'Low Stock', color: 'bg-destructive text-destructive-foreground' };
//     if (item.currentStock >= item.maxStock) return { status: 'Overstocked', color: 'bg-warning text-warning-foreground' };
//     return { status: 'Normal', color: 'bg-success text-success-foreground' };
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">Material Management</h1>
//           <p className="text-muted-foreground">Manage material requests, inventory, and consumption</p>
//         </div>
//       </div>

//       <Tabs value={activeTab} onValueChange={setActiveTab}>
//         <TabsList>
//           <TabsTrigger value="requests">Material Requests</TabsTrigger>
//           <TabsTrigger value="stock">Stock Management</TabsTrigger>
//           <TabsTrigger value="grn">GRN & Reports</TabsTrigger>
//         </TabsList>

//         <TabsContent value="requests">
//           <Card>
//             <CardHeader>
//               <div className="flex justify-between items-center">
//                 <div>
//                   <CardTitle>Material Requests</CardTitle>
//                   <CardDescription>Track and manage material purchase requests</CardDescription>
//                 </div>
//                 <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button>
//                       <Plus className="w-4 h-4 mr-2" />
//                       New Request
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent className="max-w-2xl">
//                     <DialogHeader>
//                       <DialogTitle>{editingRequest ? 'Edit Request' : 'Create Material Request'}</DialogTitle>
//                       <DialogDescription>
//                         {editingRequest ? 'Update request details' : 'Submit a new material purchase request'}
//                       </DialogDescription>
//                     </DialogHeader>
//                     <form onSubmit={handleRequestSubmit} className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label>Material Name</Label>
//                           <Input
//                             value={requestForm.materialName}
//                             onChange={(e) => setRequestForm({ ...requestForm, materialName: e.target.value })}
//                             placeholder="Enter material name"
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Category</Label>
//                           <Select value={requestForm.category} onValueChange={(value) => setRequestForm({ ...requestForm, category: value })}>
//                             <SelectTrigger>
//                               <SelectValue placeholder="Select category" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               {CATEGORIES.map(cat => (
//                                 <SelectItem key={cat} value={cat}>{cat}</SelectItem>
//                               ))}
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>
                      
//                       <div className="grid grid-cols-3 gap-4">
//                         <div className="space-y-2">
//                           <Label>Quantity</Label>
//                           <Input
//                             type="number"
//                             value={requestForm.quantityRequested}
//                             onChange={(e) => setRequestForm({ ...requestForm, quantityRequested: parseInt(e.target.value) || 0 })}
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Unit</Label>
//                           <Select value={requestForm.unit} onValueChange={(value) => setRequestForm({ ...requestForm, unit: value })}>
//                             <SelectTrigger>
//                               <SelectValue placeholder="Select unit" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               {UNITS.map(unit => (
//                                 <SelectItem key={unit} value={unit}>{unit}</SelectItem>
//                               ))}
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Urgency</Label>
//                           <Select value={requestForm.urgency} onValueChange={(value) => setRequestForm({ ...requestForm, urgency: value })}>
//                             <SelectTrigger>
//                               <SelectValue />
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value="High">High</SelectItem>
//                               <SelectItem value="Medium">Medium</SelectItem>
//                               <SelectItem value="Low">Low</SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label>Requested By</Label>
//                           <Input
//                             value={requestForm.requestedBy}
//                             onChange={(e) => setRequestForm({ ...requestForm, requestedBy: e.target.value })}
//                             placeholder="Enter requester name"
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Department</Label>
//                           <Select value={requestForm.department} onValueChange={(value) => setRequestForm({ ...requestForm, department: value })}>
//                             <SelectTrigger>
//                               <SelectValue placeholder="Select department" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               {DEPARTMENTS.map(dept => (
//                                 <SelectItem key={dept} value={dept}>{dept}</SelectItem>
//                               ))}
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label>Request Date</Label>
//                           <Input
//                             type="date"
//                             value={requestForm.requestDate}
//                             onChange={(e) => setRequestForm({ ...requestForm, requestDate: e.target.value })}
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Required Date</Label>
//                           <Input
//                             type="date"
//                             value={requestForm.requiredDate}
//                             onChange={(e) => setRequestForm({ ...requestForm, requiredDate: e.target.value })}
//                             required
//                           />
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Label>Description</Label>
//                         <Textarea
//                           value={requestForm.description}
//                           onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
//                           placeholder="Purpose and additional details"
//                           rows={3}
//                         />
//                       </div>

//                       <div className="flex justify-end space-x-2 pt-4">
//                         <Button type="button" variant="outline" onClick={() => setIsRequestDialogOpen(false)}>
//                           Cancel
//                         </Button>
//                         <Button type="submit">
//                           {editingRequest ? 'Update Request' : 'Submit Request'}
//                         </Button>
//                       </div>
//                     </form>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Material</TableHead>
//                     <TableHead>Quantity</TableHead>
//                     <TableHead>Urgency</TableHead>
//                     <TableHead>Requested By</TableHead>
//                     <TableHead>Required Date</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {requests.map((request) => (
//                     <TableRow key={request.id}>
//                       <TableCell>
//                         <div>
//                           <p className="font-medium">{request.materialName}</p>
//                           <p className="text-sm text-muted-foreground">{request.category}</p>
//                         </div>
//                       </TableCell>
//                       <TableCell>{request.quantityRequested} {request.unit}</TableCell>
//                       <TableCell>
//                         <Badge className={getUrgencyColor(request.urgency)}>
//                           {request.urgency}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <div>
//                           <p>{request.requestedBy}</p>
//                           <p className="text-sm text-muted-foreground">{request.department}</p>
//                         </div>
//                       </TableCell>
//                       <TableCell>{request.requiredDate}</TableCell>
//                       <TableCell>
//                         <Badge className={getStatusColor(request.status)}>
//                           {request.status}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Button variant="ghost" size="sm">
//                             <Edit className="w-4 h-4" />
//                           </Button>
//                           <Button variant="ghost" size="sm">
//                             <Trash2 className="w-4 h-4" />
//                           </Button>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="stock">
//           <Card>
//             <CardHeader>
//               <div className="flex justify-between items-center">
//                 <div>
//                   <CardTitle>Stock Inventory</CardTitle>
//                   <CardDescription>Monitor current stock levels and manage inventory</CardDescription>
//                 </div>
//                 <Dialog open={isStockDialogOpen} onOpenChange={setIsStockDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button>
//                       <Plus className="w-4 h-4 mr-2" />
//                       Add Stock Item
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent className="max-w-2xl">
//                     <DialogHeader>
//                       <DialogTitle>{editingStock ? 'Edit Stock Item' : 'Add Stock Item'}</DialogTitle>
//                       <DialogDescription>
//                         {editingStock ? 'Update stock details' : 'Add a new item to inventory'}
//                       </DialogDescription>
//                     </DialogHeader>
//                     <form onSubmit={handleStockSubmit} className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label>Material Name</Label>
//                           <Input
//                             value={stockForm.materialName}
//                             onChange={(e) => setStockForm({ ...stockForm, materialName: e.target.value })}
//                             placeholder="Enter material name"
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Category</Label>
//                           <Select value={stockForm.category} onValueChange={(value) => setStockForm({ ...stockForm, category: value })}>
//                             <SelectTrigger>
//                               <SelectValue placeholder="Select category" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               {CATEGORIES.map(cat => (
//                                 <SelectItem key={cat} value={cat}>{cat}</SelectItem>
//                               ))}
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>
                      
//                       <div className="grid grid-cols-4 gap-4">
//                         <div className="space-y-2">
//                           <Label>Current Stock</Label>
//                           <Input
//                             type="number"
//                             value={stockForm.currentStock}
//                             onChange={(e) => setStockForm({ ...stockForm, currentStock: parseInt(e.target.value) || 0 })}
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Min Stock</Label>
//                           <Input
//                             type="number"
//                             value={stockForm.minStock}
//                             onChange={(e) => setStockForm({ ...stockForm, minStock: parseInt(e.target.value) || 0 })}
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Max Stock</Label>
//                           <Input
//                             type="number"
//                             value={stockForm.maxStock}
//                             onChange={(e) => setStockForm({ ...stockForm, maxStock: parseInt(e.target.value) || 0 })}
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Unit</Label>
//                           <Select value={stockForm.unit} onValueChange={(value) => setStockForm({ ...stockForm, unit: value })}>
//                             <SelectTrigger>
//                               <SelectValue placeholder="Unit" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               {UNITS.map(unit => (
//                                 <SelectItem key={unit} value={unit}>{unit}</SelectItem>
//                               ))}
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label>Location</Label>
//                           <Input
//                             value={stockForm.location}
//                             onChange={(e) => setStockForm({ ...stockForm, location: e.target.value })}
//                             placeholder="Storage location"
//                             required
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Supplier</Label>
//                           <Input
//                             value={stockForm.supplier}
//                             onChange={(e) => setStockForm({ ...stockForm, supplier: e.target.value })}
//                             placeholder="Primary supplier"
//                             required
//                           />
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Label>Unit Cost</Label>
//                         <Input
//                           type="number"
//                           value={stockForm.unitCost}
//                           onChange={(e) => setStockForm({ ...stockForm, unitCost: parseFloat(e.target.value) || 0 })}
//                           placeholder="Cost per unit"
//                           required
//                         />
//                       </div>

//                       <div className="flex justify-end space-x-2 pt-4">
//                         <Button type="button" variant="outline" onClick={() => setIsStockDialogOpen(false)}>
//                           Cancel
//                         </Button>
//                         <Button type="submit">
//                           {editingStock ? 'Update Item' : 'Add Item'}
//                         </Button>
//                       </div>
//                     </form>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Material</TableHead>
//                     <TableHead>Current Stock</TableHead>
//                     <TableHead>Min/Max</TableHead>
//                     <TableHead>Location</TableHead>
//                     <TableHead>Unit Cost</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {stock.map((item) => {
//                     const stockStatus = getStockStatus(item);
//                     return (
//                       <TableRow key={item.id}>
//                         <TableCell>
//                           <div>
//                             <p className="font-medium">{item.materialName}</p>
//                             <p className="text-sm text-muted-foreground">{item.category}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center space-x-2">
//                             <Package className="w-4 h-4 text-muted-foreground" />
//                             <span>{item.currentStock} {item.unit}</span>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           <div className="text-sm">
//                             <p>Min: {item.minStock}</p>
//                             <p>Max: {item.maxStock}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell>{item.location}</TableCell>
//                         <TableCell>₹{item.unitCost}</TableCell>
//                         <TableCell>
//                           <Badge className={stockStatus.color}>
//                             {stockStatus.status}
//                           </Badge>
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center space-x-2">
//                             <Button variant="ghost" size="sm">
//                               <Edit className="w-4 h-4" />
//                             </Button>
//                             <Button variant="ghost" size="sm">
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="grn">
//           <Card>
//             <CardHeader>
//               <CardTitle>GRN & Consumption Reports</CardTitle>
//               <CardDescription>Goods Receipt Notes and material consumption tracking</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                 <Card>
//                   <CardContent className="p-4">
//                     <div className="flex items-center space-x-2">
//                       <Truck className="w-5 h-5 text-primary" />
//                       <div>
//                         <p className="text-2xl font-bold">12</p>
//                         <p className="text-xs text-muted-foreground">Pending GRNs</p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//                 <Card>
//                   <CardContent className="p-4">
//                     <div className="flex items-center space-x-2">
//                       <CheckCircle className="w-5 h-5 text-success" />
//                       <div>
//                         <p className="text-2xl font-bold">45</p>
//                         <p className="text-xs text-muted-foreground">Completed GRNs</p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//                 <Card>
//                   <CardContent className="p-4">
//                     <div className="flex items-center space-x-2">
//                       <FileText className="w-5 h-5 text-info" />
//                       <div>
//                         <p className="text-2xl font-bold">₹2.5L</p>
//                         <p className="text-xs text-muted-foreground">This Month Value</p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </div>
              
//               <div className="text-center py-8">
//                 <p className="text-muted-foreground">GRN management and consumption reports will be available here</p>
//                 <Button className="mt-4">
//                   <Plus className="w-4 h-4 mr-2" />
//                   Create GRN
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// };