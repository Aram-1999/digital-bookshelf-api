const express = require('express')
const { createBook, getAllBooks, getBookById, deleteBook, updateBook } = require('../controllers/bookController')
const router = express.Router()

router.get('/', getAllBooks)
router.post('/', createBook)
router.get('/:id', getBookById)
router.delete('/:id', deleteBook)
router.put('/:id', updateBook)

module.exports = router