function LoadingState({label = 'Loading...'}) {
    return (
        <div className="rounded-lg border border-slate-800 bg-slate-900/20 text-center text-slate-300 p-4">
            <span className="inline-flex item-center gap-3">
                <span className="h-2 w-2 animate-ping duration-300 rounded-full bg-sky-500"/>
                {label}
            </span>
        </div>
    )
}
export {LoadingState}