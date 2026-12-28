// src/models/User.js (assuming this is your file path)
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true, // Often good practice for emails
        lowercase: true, // Often good practice
        trim: true // Remove whitespace
    },
    password: {
        type: String,
        required: true,
        // Consider adding minlength for passwords
        // minlength: 6 
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// You might also want to add pre-save hooks for password hashing here
// userSchema.pre('save', async function(next) {
//   if (this.isModified('password')) {
//     this.password = await bcrypt.hash(this.password, 10);
//   }
//   next();
// });

const User = mongoose.model('User', userSchema);

export default User; // Export the User model as the default export