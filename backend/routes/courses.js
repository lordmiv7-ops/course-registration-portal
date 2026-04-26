const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Seed some initial courses
router.post('/seed', async (req, res) => {
  try {
    const coursesCount = await Course.countDocuments();
    if (coursesCount > 0) {
      return res.status(400).json({ message: 'Database already has courses' });
    }

    const initialCourses = [
      {
        title: 'Learn Blender',
        description: 'Master 3D modeling, animation, and rendering with Blender.',
        instructor: 'Jane Doe',
        capacity: 30,
        imageUrl: 'https://via.placeholder.com/300x200?text=Blender'
      },
      {
        title: 'Autodesk Maya',
        description: 'Comprehensive guide to 3D computer graphics with Autodesk Maya.',
        instructor: 'John Smith',
        capacity: 25,
        imageUrl: 'https://via.placeholder.com/300x200?text=Maya'
      },
      {
        title: 'Houdini',
        description: 'Learn procedural generation and VFX in SideFX Houdini.',
        instructor: 'Alice Johnson',
        capacity: 40,
        imageUrl: 'https://via.placeholder.com/300x200?text=Houdini'
      },
      {
        title: 'Nuke',
        description: 'Node-based digital compositing and visual effects.',
        instructor: 'Robert Brown',
        capacity: 20,
        imageUrl: 'https://via.placeholder.com/300x200?text=Nuke'
      },
      {
        title: '3ds Max',
        description: '3D modeling, animation, and rendering for games and design.',
        instructor: 'Emily White',
        capacity: 30,
        imageUrl: 'https://via.placeholder.com/300x200?text=3ds+Max'
      },
      {
        title: 'After Effects',
        description: 'Create motion graphics and visual effects for film, TV, and web.',
        instructor: 'Michael Green',
        capacity: 40,
        imageUrl: 'https://via.placeholder.com/300x200?text=After+Effects'
      },
      {
        title: 'Premiere Pro',
        description: 'Professional video editing for film, TV, and the web.',
        instructor: 'Sarah Black',
        capacity: 40,
        imageUrl: 'https://via.placeholder.com/300x200?text=Premiere+Pro'
      }
    ];

    await Course.insertMany(initialCourses);
    res.json({ message: 'Courses seeded successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Enroll in a course
router.post('/enroll/:id', auth, async (req, res) => {
  try {
    const courseId = req.params.id;
    const userId = req.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.enrolledCount >= course.capacity) {
      return res.status(400).json({ message: 'Course is at full capacity' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    user.enrolledCourses.push(courseId);
    course.enrolledCount += 1;

    await user.save();
    await course.save();

    res.json({ message: 'Successfully enrolled in course', course });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get enrolled courses for a user
router.get('/mycourses', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('enrolledCourses');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.enrolledCourses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
