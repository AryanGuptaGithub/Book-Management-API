import mongoose from 'mongoose';
import { bookSchema } from './book.schema.js'


const BookModel = mongoose.model('Book', bookSchema);

export default class BookRepository {


    // -----Change code in below functions only-----

    //book creation
    async createBook(bookData) {
            try{
                const book = new BookModel(bookData);
                return await book.save();
            }catch(err){
               throw new Error("Error creating book:",err);
            }
    }

    //filtering the book by id
    async getOne(id) {
            try{
                return await BookModel.findById(id);
            }catch(err){
                throw new Error("Error fetching book:",err.message);
            }
    }
}