import { useRouteError } from "react-router-dom"

export function PageError () {    
    
    const error: any = useRouteError()

    return <main>
        <h1 className="text-xl">Something wrong...</h1>
        <p>
            {error?.error?.toString() ?? error?.toString()}
        </p>    
    </main>
}