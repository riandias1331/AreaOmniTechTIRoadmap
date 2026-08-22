// Bcrypt mongodb

// model.ts
// userSchema.pre('save', async function (next: (err?: Error) => void) {
//   const user = this as IUser
//   if (!user.isModified('password')) return next()

//   try {
//     const salt = await bcrypt.genSalt(10)
//     user.password = await bcrypt.hash(user.password, salt)
//     next()
//   } catch (err) {
//     next(err as Error)
//   }
// })


// Bcrypt postgresql