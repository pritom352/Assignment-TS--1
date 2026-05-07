//! Problem 1:

const filterEvenNumbers=(ary:number[]):number[]=>{
    const newAry:number[]=[]
    for(const num of ary){
        if(num % 2 ===0){
            newAry.push(num)
        }
    }
    return newAry
}


//! Problem 2:

const reverseString=(data:string):string=>{
const newData = data.split("").reverse().join("")
return newData
}


//! Problem 3:

type StringOrNumber = string | number
const checkType=(data:StringOrNumber):StringOrNumber=>{
    if(typeof data === "string"){
    return "String"

    }
    else{ return "Number"}
}


//! Problem 4:
const getProperty = <T>(obj: T, key: keyof T) => {
  return obj[key];
};


//! Problem 5:

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (
  data: Book
): Book & { isRead: boolean } => {
  return {
    ...data,
    isRead: true,
  };
};


//! Problem 6:

class Person {
    name:string;
    age:number;
    constructor(name:string, age:number){
        this.name= name;
        this.age= age;
    }
}

class Student extends Person{
    grade: string;
    constructor(name:string,age:number,grade:string){
        super(name,age);
        this.grade= grade;
    }
    getDetails():string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}


//!   Problem 7:

const getIntersection =(ary1:number[], ary2:number[]):number[] => {
const newAry = ary1.filter((num:number)=> ary2.includes(num))
return newAry
}



