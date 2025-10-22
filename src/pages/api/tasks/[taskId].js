import { NextApiRequest, NextApiResponse } from 'next';

// Örnek bir bellek içi veri deposu (gerçek uygulamada MongoDB kullanılmalıdır)
let tasks = [];

export default function handler(req, res) {
  const { taskId } = req.query;
  
  if (!taskId) {
    return res.status(400).json({ success: false, message: 'Görev ID si gereklidir' });
  }
  
  switch (req.method) {
    case 'GET':
      return getTaskById(req, res, taskId);
    case 'PUT':
      return updateTask(req, res, taskId);
    case 'DELETE':
      return deleteTask(req, res, taskId);
    default:
      return res.status(405).json({ message: 'Method not allowed' });
  }
}

// ID'ye göre görev getir
function getTaskById(req, res, taskId) {
  try {
    const task = tasks.find(t => t.id === taskId);
    
    if (!task) {
      return res.status(404).json({ success: false, message: 'Görev bulunamadı' });
    }
    
    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Görevi güncelle
function updateTask(req, res, taskId) {
  try {
    const { title, description, status } = req.body;
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex === -1) {
      return res.status(404).json({ success: false, message: 'Görev bulunamadı' });
    }
    
    // Mevcut görevi al
    const updatedTask = { 
      ...tasks[taskIndex],
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(status && { status }),
      updatedAt: new Date().toISOString()
    };
    
    // Görevi güncelle
    tasks[taskIndex] = updatedTask;
    
    return res.status(200).json({ success: true, data: updatedTask });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Görevi sil
function deleteTask(req, res, taskId) {
  try {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex === -1) {
      return res.status(404).json({ success: false, message: 'Görev bulunamadı' });
    }
    
    // Görevi diziden çıkar
    const deletedTask = tasks[taskIndex];
    tasks = tasks.filter(t => t.id !== taskId);
    
    return res.status(200).json({ success: true, data: deletedTask });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}