import { useState } from "react"


export default function Home(){
    const [name,setName] = useState<string>('');
    
    return(
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)] bg-slate-50">
            <div className="font-bold text-slate-800">
                <h1 className="text-2xl">
                    ポケモン英語変換サイト
                </h1>
                <div className="flex">
                    <input type="text" value={name} onChange={(event) => setName(event.target.value)} className="shadow-md rounded-md border border-black text-slate-800" />
                    <button className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-lg active:shadow-sm transition cursor-pointer">
                        変換
                    </button>
                </div>
            </div>
        </div>
    )
}