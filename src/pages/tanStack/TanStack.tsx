import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "./ProductSchema";
import { useAddProduct, useDeleteProduct, useGetProducts } from "./Query";

 function ProductForm() {
  // Hooklarni import qildik
const { data: products = [] } = useGetProducts();
  const mutation = useAddProduct();
  const deleteMutation = useDeleteProduct();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: any) => {
    mutation.mutate(data);
    reset();
  };

  const inputClass = "w-full bg-black/40 border border-cyan-500/30 text-cyan-100 placeholder-cyan-500/50 rounded-lg px-4 py-3 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all backdrop-blur-sm";
  const errorClass = "text-pink-500 text-xs mt-1 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]";

  return (
    <div className="min-h-screen bg-[#050505] p-6 flex flex-col md:flex-row gap-8 justify-center items-start">
      
      {/* FORM */}
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm bg-black/20 backdrop-blur-xl border border-fuchsia-500/30 p-8 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.2)]">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-6 text-center">Yangi Mahsulot</h2>
        
        {/* Kategoriya */}
        <div className="mb-4">
          <select {...register("kategoriya")} className={inputClass}>
            <option value="" className="bg-black">Kategoriyani tanlang</option>
            <option value="Kiyimlar" className="bg-black">Kiyimlar</option>
            <option value="Oziq-ovqat" className="bg-black">Oziq-ovqat</option>
          </select>
          {errors.kategoriya && <p className={errorClass}>{String(errors.kategoriya.message)}</p>}
        </div>

           {/* Nomi */}

        <div className="mb-4">

          <input {...register("nomi")} placeholder="Nomi" className={inputClass} />

          {errors.nomi && <p className={errorClass}>{errors.nomi.message}</p>}

        </div>



        {/* Narxi */}

        <div className="mb-4">

          <input type="number" {...register("narxi")} placeholder="Narxi" className={inputClass} />

          {errors.narxi && <p className={errorClass}>{errors.narxi.message}</p>}

        </div>



        {/* Miqdor */}

        <div className="mb-4">

          <input type="number" {...register("miqdor")} placeholder="Miqdor" className={inputClass} />

          {errors.miqdor && <p className={errorClass}>{errors.miqdor.message}</p>}

        </div>



        {/* Tavsif */}

        <div className="mb-6">

          <textarea {...register("description")} placeholder="Tavsif..." className={`${inputClass} h-24 resize-none`} />

          {errors.description && <p className={errorClass}>{errors.description.message}</p>}

        </div>



        <button disabled={mutation.isPending} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg font-bold text-white transition-all hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]">
          {mutation.isPending ? "Yuborilmoqda..." : "Saqlash"}
        </button>
      </form>

      {/* CARD LIST */}
      <div className="flex flex-wrap gap-4 max-w-lg">
        {products && products.map((p: any, index: number) => (
          <div key={index} className="w-64 bg-black/40 border border-cyan-500/30 p-5 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.1)] backdrop-blur-md">
            <h3 className="text-cyan-400 font-bold truncate">{p.nomi}</h3>
            <p className="text-xs text-fuchsia-300 mb-2">{p.kategoriya}</p>
            <div className="text-sm text-cyan-100 space-y-1 border-t border-cyan-500/20 pt-2">
              <p>Narxi: <span className="text-cyan-400">{p.narxi} $</span></p>
              <p>Miqdor: <span className="text-cyan-400">{p.miqdor} ta</span></p>
              <button 
            onClick={() => deleteMutation.mutate(p.id)}
            disabled={deleteMutation.isPending}
            className="mt-3 w-full py-1 text-xs bg-pink-900/50 hover:bg-pink-600 text-pink-200 rounded transition-all"
          >
            {deleteMutation.isPending ? "O'chirilmoqda..." : "O'chirish"}
          </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ProductForm;