import { useState } from "react"
import pokemon from '../data/pokemon.json';

export default function Home(){
    const [name,setName] = useState<string>('');
    const [answer,setAnswer] = useState<string>('');
    const [open,setOpen] = useState<boolean>(false);

    const getEnglish = (nm:string) => {
        for(let i = 0;i < 1025;i ++){
            if(pokemon[i].name_ja == nm){
                setAnswer(pokemon[i].name_en);
                break;
            }else if(i = 2024){
                setAnswer("このポケモンは見つかりませんでした");
            }
        }
    }
    
    return(
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)] bg-slate-50">
            <div className="font-bold text-slate-800">
                <h1 className="text-2xl">
                    ポケモン英語変換サイト
                </h1>
                <div className="flex">
                    <input type="text" value={name} onChange={(event) => setName(event.target.value)} className="shadow-md rounded-md border border-black text-slate-800" />
                    <button onClick={()=>{getEnglish(name),setOpen(true)}} className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-lg active:shadow-sm transition cursor-pointer">
                        変換
                    </button>
                </div>
                {open && (
                    <div className="flex">
                        <p className="text-2xl">{answer}</p>
                        <button onClick={()=>setOpen(false)} className="bg-blue-500 hover:bg-blue-600 active:bg-red-700 text-white px-6 py-2 rounded-lg shadow-lg active:shadow-sm transition cursor-pointer">
                            閉じる
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}