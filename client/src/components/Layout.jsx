import {NavLink, Outlet} from 'react-router-dom'

const navLinkDefaultStyles = "px-4 py-2 text-sm font-medium transition-colors duration-150"

const linkStyles = ({isActive}) => {
    return `${navLinkDefaultStyles} ${isActive ? "bg-slate-700 text-white" : "text-slate-300 hover:text-white"}`
}

function Layout() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur p-4">
                <div className="mx-auto flex flex-col max-w-6xl gap-4
                        items-start sm:flex-row sm:items-center sm:justify-between ">
                    <h1 className="text-2xl font-semibold">
                        Students Portal
                    </h1>
                    <div className="flex gap-2 ">
                        <NavLink to="/" className={linkStyles}>Leaderboard</NavLink>
                        <NavLink to="/dashboard" className={linkStyles}>Dashboard</NavLink>
                    </div>

                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-6">
                <Outlet />
            </main>
        </div>
    )
}

export { Layout };