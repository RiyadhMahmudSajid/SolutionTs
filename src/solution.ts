const formatValue = (value:string|number|boolean):string|number|boolean|undefined =>{
  
    if( typeof value === "number"){
        return value * 10
    }
    else if(typeof value === "string"){
        return `${(value).toUpperCase()}`
    }

    else if(typeof value === "boolean"){
        return !value
    }

}


const getLength = (value:string|unknown[]):number =>{
  if(typeof value === 'string'){
    return value.length
  }
  else if(Array.isArray(value)){
    return value.length
  }

  return 0
}


class Person {
    name:string;
    age:number
    constructor(name:string,age:number)
    {
        this.name= name;
        this.age = age
    }
    getDetails():string{
        return `'Name:${this.name},Age:${this.age}'`
    }
}

type Books = {
    title:string;
    rating:number;
}

const filterByRating = (inputs: Books[]):Books[] =>{
    const result = inputs.filter((input)=>input.rating > 4 )
    return result
}


type User = {
    id:number;
    name:string;
    email:string;
    isActive:Boolean
}


const filterActiveUsers = (input: User[]):User[] => {
    const activeUser = input.filter((user)=>user.isActive === true)
    return activeUser
}

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}
const printBookDetails  = (input:Book):void =>{
 
    console.log(`Title:${input.title} Author:${input.author} Published:${input.publishedYear} Available:${input.isAvailable ? 'Yes' : 'No' }`)
   

}
const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: false,
};


const getUniqueValues = (num1: (number | string)[], num2: (number | string)[]): (number | string)[] => {
    const result: (number | string)[] = []

    for (let i = 0; i < num1.length; i++) {

        if (!result.includes(num1[i]!)) {

            result.push(num1[i]!)
        }
    }

    for (let i = 0; i < num2.length; i++) {
        if (!result.includes(num2[i]!)) {

            result.push(num2[i]!)
        }
    }


    return result

}

type product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number 
}
const calculateTotalPrice = (input: product[]) => {
    const result = input.reduce((previous, current) => {
        const calculatePrice = current.price * current.quantity
        const finalResult = current.discount ? (calculatePrice * current.discount) / 100 : 0;
        return previous + (calculatePrice - finalResult)
    }, 0)
    return result
}
