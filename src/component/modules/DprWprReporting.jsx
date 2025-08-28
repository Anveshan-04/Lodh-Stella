// import React, { useState } from 'react';
// import { Plus, Cloud, Users, Package, Edit, Trash2, Calendar, FileText } from 'lucide-react';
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

// // Removed interface Report

// const DUMMY_REPORTS = [ // Removed Report[] type annotation
//   {
//     id: '1',
//     date: '2024-01-22',
//     type: 'DPR',
//     weather: 'Sunny',
//     temperature: '28°C',
//     workProgress: 'Foundation work Block A - 85% complete',
//     laborStrength: 45,
//     materialUsed: 'Cement: 50 bags, Steel: 2 tons',
//     equipmentUsed: 'Excavator, Concrete mixer, Crane',
//     safetyObservations: 'All safety protocols followed',
//     challenges: 'Minor delay due to material delivery',
//     tomorrowPlan: 'Complete foundation work and start column work',
//     createdBy: 'John Smith',
//     status: 'Submitted'
//   },
//   {
//     id: '2',
//     date: '2024-01-15',
//     type: 'WPR',
//     weather: 'Cloudy',
//     temperature: '25°C',
//     workProgress: 'Week progress: Foundation 90%, Columns 45%',
//     laborStrength: 42,
//     materialUsed: 'Cement: 320 bags, Steel: 12 tons, Blocks: 500 units',
//     equipmentUsed: 'Multiple equipment sets',
//     safetyObservations: '2 minor incidents reported and resolved',
//     challenges: 'Weather delays on 2 days',
//     tomorrowPlan: 'Focus on completing column work',
//     createdBy: 'Mike Johnson',
//     status: 'Approved'
//   }
// ];

// export const DprWprReporting = () => { // Removed React.FC
//   const [reports, setReports] = useState(DUMMY_REPORTS); // Removed Report[] type annotation
//   const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
//   const [editingReport, setEditingReport] = useState(null); // Removed Report | null type annotation
//   const [activeTab, setActiveTab] = useState('reports');
//   const [formData, setFormData] = useState({
//     date: '',
//     type: 'DPR', // Removed 'DPR' | 'WPR' type assertion
//     weather: '',
//     temperature: '',
//     workProgress: '',
//     laborStrength: 0,
//     materialUsed: '',
//     equipmentUsed: '',
//     safetyObservations: '',
//     challenges: '',
//     tomorrowPlan: '',
//     status: 'Draft' // Removed 'Draft' | 'Submitted' | 'Approved' type assertion
//   });

//   const handleSubmit = (e) => { // Removed React.FormEvent type annotation
//     e.preventDefault();
//     if (editingReport) {
//       setReports(reports.map(report => 
//         report.id === editingReport.id 
//           ? { ...report, ...formData }
//           : report
//       ));
//       setEditingReport(null);
//     } else {
//       const newReport = { // Removed Report type annotation
//         id: Date.now().toString(),
//         ...formData,
//         createdBy: 'Current User'
//       };
//       setReports([...reports, newReport]);
//     }
//     setFormData({
//       date: '',
//       type: 'DPR',
//       weather: '',
//       temperature: '',
//       workProgress: '',
//       laborStrength: 0,
//       materialUsed: '',
//       equipmentUsed: '',
//       safetyObservations: '',
//       challenges: '',
//       tomorrowPlan: '',
//       status: 'Draft'
//     });
//     setIsCreateDialogOpen(false);
//   };

//   const handleEdit = (report) => { // Removed Report type annotation
//     setEditingReport(report);
//     setFormData({
//       date: report.date,
//       type: report.type,
//       weather: report.weather,
//       temperature: report.temperature,
//       workProgress: report.workProgress,
//       laborStrength: report.laborStrength,
//       materialUsed: report.materialUsed,
//       equipmentUsed: report.equipmentUsed,
//       safetyObservations: report.safetyObservations,
//       challenges: report.challenges,
//       tomorrowPlan: report.tomorrowPlan,
//       status: report.status
//     });
//     setIsCreateDialogOpen(true);
//   };

//   const handleDelete = (reportId) => { // Removed string type annotation
//     setReports(reports.filter(report => report.id !== reportId));
//   };

//   const getStatusColor = (status) => { // Removed string type annotation
//     switch (status) {
//       case 'Approved': return 'bg-success text-success-foreground';
//       case 'Submitted': return 'bg-info text-info-foreground';
//       case 'Draft': return 'bg-warning text-warning-foreground';
//       default: return 'bg-secondary text-secondary-foreground';
//     }
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">DPR/WPR Reporting</h1>
//           <p className="text-muted-foreground">Daily and Weekly Progress Reports with AI insights</p>
//         </div>
//         <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
//           <DialogTrigger asChild>
//             <Button className="flex items-center space-x-2">
//               <Plus className="w-4 h-4" />
//               <span>Create Report</span>
//             </Button>
//           </DialogTrigger>
//           <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
//             <DialogHeader>
//               <DialogTitle>{editingReport ? 'Edit Report' : 'Create New Report'}</DialogTitle>
//               <DialogDescription>
//                 {editingReport ? 'Update report details' : 'Create a comprehensive progress report'}
//               </DialogDescription>
//             </DialogHeader>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-3 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="date">Date</Label>
//                   <Input
//                     id="date"
//                     type="date"
//                     value={formData.date}
//                     onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="type">Report Type</Label>
//                   <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
//                     <SelectTrigger>
//                       <SelectValue />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="DPR">Daily Progress Report</SelectItem>
//                       <SelectItem value="WPR">Weekly Progress Report</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="status">Status</Label>
//                   <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
//                     <SelectTrigger>
//                       <SelectValue />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="Draft">Draft</SelectItem>
//                       <SelectItem value="Submitted">Submitted</SelectItem>
//                       <SelectItem value="Approved">Approved</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="weather">Weather Conditions</Label>
//                   <Select value={formData.weather} onValueChange={(value) => setFormData({ ...formData, weather: value })}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select weather" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="Sunny">Sunny</SelectItem>
//                       <SelectItem value="Cloudy">Cloudy</SelectItem>
//                       <SelectItem value="Rainy">Rainy</SelectItem>
//                       <SelectItem value="Windy">Windy</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="temperature">Temperature</Label>
//                   <Input
//                     id="temperature"
//                     value={formData.temperature}
//                     onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
//                     placeholder="e.g., 28°C"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="workProgress">Work Progress</Label>
//                 <Textarea
//                   id="workProgress"
//                   value={formData.workProgress}
//                   onChange={(e) => setFormData({ ...formData, workProgress: e.target.value })}
//                   placeholder="Describe the progress made today/this week"
//                   rows={3}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="laborStrength">Labor Strength</Label>
//                   <Input
//                     id="laborStrength"
//                     type="number"
//                     value={formData.laborStrength}
//                     onChange={(e) => setFormData({ ...formData, laborStrength: parseInt(e.target.value) || 0 })}
//                     placeholder="Number of workers"
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="materialUsed">Materials Used</Label>
//                   <Input
//                     id="materialUsed"
//                     value={formData.materialUsed}
//                     onChange={(e) => setFormData({ ...formData, materialUsed: e.target.value })}
//                     placeholder="List materials with quantities"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="equipmentUsed">Equipment Used</Label>
//                 <Input
//                   id="equipmentUsed"
//                   value={formData.equipmentUsed}
//                   onChange={(e) => setFormData({ ...formData, equipmentUsed: e.target.value })}
//                   placeholder="List equipment used"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="safetyObservations">Safety Observations</Label>
//                 <Textarea
//                   id="safetyObservations"
//                   value={formData.safetyObservations}
//                   onChange={(e) => setFormData({ ...formData, safetyObservations: e.target.value })}
//                   placeholder="Any safety incidents or observations"
//                   rows={2}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="challenges">Challenges Faced</Label>
//                 <Textarea
//                   id="challenges"
//                   value={formData.challenges}
//                   onChange={(e) => setFormData({ ...formData, challenges: e.target.value })}
//                   placeholder="Any challenges or issues encountered"
//                   rows={2}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="tomorrowPlan">Tomorrow's Plan</Label>
//                 <Textarea
//                   id="tomorrowPlan"
//                   value={formData.tomorrowPlan}
//                   onChange={(e) => setFormData({ ...formData, tomorrowPlan: e.target.value })}
//                   placeholder="Plan for tomorrow/next period"
//                   rows={2}
//                 />
//               </div>

//               <div className="flex justify-end space-x-2 pt-4">
//                 <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
//                   Cancel
//                 </Button>
//                 <Button type="submit">
//                   {editingReport ? 'Update Report' : 'Create Report'}
//                 </Button>
//               </div>
//             </form>
//           </DialogContent>
//         </Dialog>
//       </div>

//       <Tabs value={activeTab} onValueChange={setActiveTab}>
//         <TabsList>
//           <TabsTrigger value="reports">All Reports</TabsTrigger>
//           <TabsTrigger value="dpr">Daily Reports</TabsTrigger>
//           <TabsTrigger value="wpr">Weekly Reports</TabsTrigger>
//         </TabsList>

//         <TabsContent value="reports">
//           <Card>
//             <CardHeader>
//               <CardTitle>All Reports</CardTitle>
//               <CardDescription>View and manage all progress reports</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Type</TableHead>
//                     <TableHead>Weather</TableHead>
//                     <TableHead>Progress Summary</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {reports.map((report) => (
//                     <TableRow key={report.id}>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Calendar className="w-4 h-4 text-muted-foreground" />
//                           <span>{report.date}</span>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant="outline">{report.type}</Badge>
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Cloud className="w-4 h-4 text-muted-foreground" />
//                           <span>{report.weather}</span>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <p className="text-sm">{report.workProgress.substring(0, 50)}...</p>
//                       </TableCell>
//                       <TableCell>
//                         <Badge className={getStatusColor(report.status)}>
//                           {report.status}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleEdit(report)}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </Button>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleDelete(report.id)}
//                           >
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

//         <TabsContent value="dpr">
//           <Card>
//             <CardHeader>
//               <CardTitle>Daily Progress Reports</CardTitle>
//               <CardDescription>Daily site progress and activities</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Weather</TableHead>
//                     <TableHead>Labor Strength</TableHead>
//                     <TableHead>Progress</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {reports.filter(report => report.type === 'DPR').map((report) => (
//                     <TableRow key={report.id}>
//                       <TableCell>{report.date}</TableCell>
//                       <TableCell>{report.weather} ({report.temperature})</TableCell>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Users className="w-4 h-4 text-muted-foreground" />
//                           <span>{report.laborStrength}</span>
//                         </div>
//                       </TableCell>
//                       <TableCell>{report.workProgress.substring(0, 40)}...</TableCell>
//                       <TableCell>
//                         <Badge className={getStatusColor(report.status)}>
//                           {report.status}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleEdit(report)}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </Button>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleDelete(report.id)}
//                           >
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

//         <TabsContent value="wpr">
//           <Card>
//             <CardHeader>
//               <CardTitle>Weekly Progress Reports</CardTitle>
//               <CardDescription>Weekly summary and analysis</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Week Of</TableHead>
//                     <TableHead>Overall Progress</TableHead>
//                     <TableHead>Challenges</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {reports.filter(report => report.type === 'WPR').map((report) => (
//                     <TableRow key={report.id}>
//                       <TableCell>{report.date}</TableCell>
//                       <TableCell>{report.workProgress.substring(0, 50)}...</TableCell>
//                       <TableCell>{report.challenges.substring(0, 30)}...</TableCell>
//                       <TableCell>
//                         <Badge className={getStatusColor(report.status)}>
//                           {report.status}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center space-x-2">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleEdit(report)}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </Button>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleDelete(report.id)}
//                           >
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
//       </Tabs>
//     </div>
//   );
// };