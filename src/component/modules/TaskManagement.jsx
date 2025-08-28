// import React, { useState } from 'react';
// import { Plus, Calendar, User, Paperclip, Edit, Trash2, Eye } from 'lucide-react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Badge } from '@/components/ui/badge';
// import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// const DUMMY_TASKS = [
//   {
//     id: '1',
//     title: 'Foundation Inspection - Block A',
//     description: 'Complete structural inspection of foundation work in Block A',
//     assignedTo: 'John Smith',
//     dueDate: '2024-01-25',
//     priority: 'High',
//     status: 'In Progress',
//     attachments: ['foundation_plan.pdf', 'checklist.xlsx'],
//     createdBy: 'Mike Johnson',
//     createdAt: '2024-01-20'
//   },
//   {
//     id: '2',
//     title: 'Material Quality Check',
//     description: 'Quality check for incoming cement and steel materials',
//     assignedTo: 'Sarah Wilson',
//     dueDate: '2024-01-23',
//     priority: 'Medium',
//     status: 'Pending',
//     attachments: ['quality_standards.pdf'],
//     createdBy: 'Mike Johnson',
//     createdAt: '2024-01-21'
//   }
// ];

// const TEAM_MEMBERS = [
//   'John Smith', 'Sarah Wilson', 'David Brown', 'Emma Davis', 'Michael Chen', 'Lisa Garcia'
// ];

// export const TaskManagement = () => {
//   const [tasks, setTasks] = useState(DUMMY_TASKS);
//   const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     assignedTo: '',
//     dueDate: '',
//     priority: 'Medium',
//     status: 'Pending'
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (editingTask) {
//       setTasks(tasks.map(task => 
//         task.id === editingTask.id 
//           ? { ...task, ...formData }
//           : task
//       ));
//       setEditingTask(null);
//     } else {
//       const newTask = {
//         id: Date.now().toString(),
//         ...formData,
//         attachments: [], // Attachments are not part of the form, so default to empty
//         createdBy: 'Current User', // Placeholder for the current user
//         createdAt: new Date().toISOString().split('T')[0] // Current date
//       };
//       setTasks([...tasks, newTask]);
//     }
//     setFormData({ // Reset form data
//       title: '',
//       description: '',
//       assignedTo: '',
//       dueDate: '',
//       priority: 'Medium',
//       status: 'Pending'
//     });
//     setIsCreateDialogOpen(false); // Close the dialog
//   };

//   const handleEdit = (task) => {
//     setEditingTask(task);
//     setFormData({
//       title: task.title,
//       description: task.description,
//       assignedTo: task.assignedTo,
//       dueDate: task.dueDate,
//       priority: task.priority,
//       status: task.status
//     });
//     setIsCreateDialogOpen(true);
//   };

//   const handleDelete = (taskId) => {
//     setTasks(tasks.filter(task => task.id !== taskId));
//   };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'High': return 'bg-destructive text-destructive-foreground';
//       case 'Medium': return 'bg-warning text-warning-foreground';
//       case 'Low': return 'bg-success text-success-foreground';
//       default: return 'bg-secondary text-secondary-foreground';
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'Completed': return 'bg-success text-success-foreground';
//       case 'In Progress': return 'bg-info text-info-foreground';
//       case 'Pending': return 'bg-warning text-warning-foreground';
//       default: return 'bg-secondary text-secondary-foreground';
//     }
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-foreground">Daily Task Management</h1>
//           <p className="text-muted-foreground">Create, assign and track construction tasks</p>
//         </div>
//         <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
//           <DialogTrigger asChild>
//             <Button className="flex items-center space-x-2">
//               <Plus className="w-4 h-4" />
//               <span>Create Task</span>
//             </Button>
//           </DialogTrigger>
//           <DialogContent className="max-w-2xl">
//             <DialogHeader>
//               <DialogTitle>{editingTask ? 'Edit Task' : 'Create New Task'}</DialogTitle>
//               <DialogDescription>
//                 {editingTask ? 'Update task details' : 'Add a new task for your construction project'}
//               </DialogDescription>
//             </DialogHeader>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="title">Task Title</Label>
//                   <Input
//                     id="title"
//                     value={formData.title}
//                     onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                     placeholder="Enter task title"
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="assignedTo">Assign To</Label>
//                   <Select value={formData.assignedTo} onValueChange={(value) => setFormData({ ...formData, assignedTo: value })}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select team member" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {TEAM_MEMBERS.map(member => (
//                         <SelectItem key={member} value={member}>{member}</SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="description">Description</Label>
//                 <Textarea
//                   id="description"
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   placeholder="Describe the task in detail"
//                   rows={3}
//                 />
//               </div>
//               <div className="grid grid-cols-3 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="dueDate">Due Date</Label>
//                   <Input
//                     id="dueDate"
//                     type="date"
//                     value={formData.dueDate}
//                     onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="priority">Priority</Label>
//                   <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
//                     <SelectTrigger>
//                       <SelectValue />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="High">High</SelectItem>
//                       <SelectItem value="Medium">Medium</SelectItem>
//                       <SelectItem value="Low">Low</SelectItem>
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
//                       <SelectItem value="Pending">Pending</SelectItem>
//                       <SelectItem value="In Progress">In Progress</SelectItem>
//                       <SelectItem value="Completed">Completed</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//               <div className="flex justify-end space-x-2 pt-4">
//                 <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
//                   Cancel
//                 </Button>
//                 <Button type="submit">
//                   {editingTask ? 'Update Task' : 'Create Task'}
//                 </Button>
//               </div>
//             </form>
//           </DialogContent>
//         </Dialog>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Tasks Overview</CardTitle>
//           <CardDescription>Manage and track all construction tasks</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Task</TableHead>
//                 <TableHead>Assigned To</TableHead>
//                 <TableHead>Due Date</TableHead>
//                 <TableHead>Priority</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {tasks.map((task) => (
//                 <TableRow key={task.id}>
//                   <TableCell>
//                     <div>
//                       <p className="font-medium">{task.title}</p>
//                       <p className="text-sm text-muted-foreground">{task.description}</p>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center space-x-2">
//                       <User className="w-4 h-4 text-muted-foreground" />
//                       <span>{task.assignedTo}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center space-x-2">
//                       <Calendar className="w-4 h-4 text-muted-foreground" />
//                       <span>{task.dueDate}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Badge className={getPriorityColor(task.priority)}>
//                       {task.priority}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     <Badge className={getStatusColor(task.status)}>
//                       {task.status}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center space-x-2">
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         onClick={() => handleEdit(task)}
//                       >
//                         <Edit className="w-4 h-4" />
//                       </Button>
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         onClick={() => handleDelete(task.id)}
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </Button>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };