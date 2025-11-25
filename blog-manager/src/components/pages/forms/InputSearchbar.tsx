interface InputSearchbarInterface {
    placeholder: string,
    value: string,
    onChange: (s: string) => void
}

export function InputSearchbar ({placeholder, value, onChange}: InputSearchbarInterface) {
    return <input 
    type="text"
    id="email-adress-icon"
    className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2"
    placeholder={placeholder}
    
    />
}