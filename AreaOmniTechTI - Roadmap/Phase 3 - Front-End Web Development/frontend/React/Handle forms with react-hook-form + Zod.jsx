// Handle forms with react-hook-form + Zod
// A combinação mais poderosa pra formulários hoje.
// Instalação
// Bashnpm install react-hook-form zod @hookform/resolvers
// Exemplo completo
// tsx// components/ContatoForm.tsx
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import * as z from 'zod'

// const schema = z.object({
//   nome: z.string().min(2, 'Nome muito curto'),
//   email: z.string().email('Email inválido'),
//   mensagem: z.string().min(10, 'Mensagem muito curta'),
// })

// type FormData = z.infer<typeof schema>

// export default function ContatoForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//     reset,
//   } = useForm<FormData>({
//     resolver: zodResolver(schema),
//   })

//   const onSubmit = async (data: FormData) {
//     console.log('Dados enviados:', data)
//     // Aqui você mandaria pro backend ou email
//     alert('Mensagem enviada!')
//     reset()
//   }

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//       <div>
//         <input
//           {...register('nome')}
//           placeholder="Seu nome"
//           className="w-full px-4 py-2 border rounded-lg"
//         />
//         {errors.nome && <p className="text-red-500 text-sm">{errors.nome.message}</p>}
//       </div>

//       <div>
//         <input
//           {...register('email')}
//           type="email"
//           placeholder="seu@email.com"
//           className="w-full px-4 py-2 border rounded-lg"
//         />
//         {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
//       </div>

//       <div>
//         <textarea
//           {...register('mensagem')}
//           rows={5}
//           placeholder="Sua mensagem"
//           className="w-full px-4 py-2 border rounded-lg"
//         />
//         {errors.mensagem && <p className="text-red-500 text-sm">{errors.mensagem.message}</p>}
//       </div>

//       <button
//         type="submit"
//         disabled={isSubmitting}
//         className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//       >
//         {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
//       </button>
//     </form>
//   )
// }