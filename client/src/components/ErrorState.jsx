function ErrorState({error}) {
    return (
        <div className="rounded-lg border border-rose-800 bg-rose-900/20 text-center text-rose-300 p-4">
            <span className="inline-flex item-center gap-3">
                {error?.message ?? "Something went wrong"}
            </span>
        </div>
    )
}
export {ErrorState}