

const Jokegrid = () => {
    const jokes = ["Why did the chicken cross the road?", "To get to the other side!"];
    
    return (
        <>
            <div className="grid grid-cols-3 gap-4 p-4">
                <div>
                    <div className="bg-slate-100 p-4 rounded-md shadow-md">
                        <h1 className="text-lg mb-6 text-center"></h1>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Jokegrid