const { Blog, User } = require('../models')

exports.createBlog = async (req, res) => {

  try {

    const blog = await Blog.create({
      ...req.body,
      UserId: req.userData.userId
    })

    res.status(201).json(blog)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }

}

exports.getBlogs = async (req, res) => {

  try {

    const blogs = await Blog.findAll({
      include: [{
        model: User,
        attributes: ['id', 'name', 'email']
      }],
      order: [['createdAt', 'DESC']]
    })

    res.json(blogs)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }

}

exports.getBlogById = async (req, res) => {

  try {

    const blog = await Blog.findByPk(req.params.id, {
      include: [{
        model: User,
        attributes: ['id', 'name', 'email']
      }]
    })

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found'
      })
    }

    res.json(blog)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }

}

exports.getUserBlogs = async (req, res) => {

  try {

    const blogs = await Blog.findAll({
      where: { UserId: req.userData.userId },
      order: [['createdAt', 'DESC']]
    })

    res.json(blogs)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }

}

exports.updateBlog = async (req, res) => {

  try {

    const blog = await Blog.findOne({
      where: { id: req.params.id, UserId: req.userData.userId }
    })

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found or unauthorized'
      })
    }

    blog.title = req.body.title || blog.title
    blog.content = req.body.content || blog.content
    await blog.save()

    res.json(blog)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }

}

exports.deleteBlog = async (req, res) => {

  try {

    const blog = await Blog.findOne({
      where: { id: req.params.id, UserId: req.userData.userId }
    })

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found or unauthorized'
      })
    }

    await blog.destroy()

    res.json({
      message: 'Blog deleted successfully'
    })

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }

}