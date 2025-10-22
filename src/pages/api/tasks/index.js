import { NextApiRequest, NextApiResponse } from 'next';

// Örnek bir bellek içi veri deposu (gerçek uygulamada MongoDB kullanılmalıdır)
let tasks = [];

export default function handler(req, res) {
  switch (req.method) {
    case 'GET':
      return getTasks(req, res);
    case 'POST':
      return createTask(req, res);
    default:
      return res.status(405).json({ message: 'Method not allowed' });
  }
}

// Tüm görevleri getir
function getTasks(req, res) {
  try {
    return res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Yeni görev oluştur
function createTask(req, res) {
  try {
    const { title, description, status = 'todo' } = req.body;
    
    if (!title) {
      return res.status(400).json({ 
        success: false, 
        message: 'Görev başlığı gereklidir' 
      });
    }
    
    const newTask = {
      id: Date.now().toString(),
      title,
      description: description || '',
      status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    
    return res.status(201).json({ success: true, data: newTask });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}