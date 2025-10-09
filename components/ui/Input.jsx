export default function Input({
    type,
    placeholder,
    ...props
}){
    return <input type={type} className="h-9 w-full rounded-md  border-slate-200 px-3 py-1 text-base shadow-xs outline-none focus-visible:border-blue-500 focus-visible:ring-[3px]
    focus-visible:ring-blue-500/50 md:text-sm"
    placeholder={placeholder} {...props}/>
} 