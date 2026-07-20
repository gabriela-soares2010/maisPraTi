 //PILHAS.  
 //Last In, First Out
 
 class Node{
    constructor(value){
        this.value=value
        this.next=null
    }
 }

 class StackLInked{
    constructor(){
        this.top = null
        this.size=0
    }
    push(){
        let newNode= new Node(value)
        newNode.next= this.top
        this.top= newNode
        this.size++
    }
    pop(value){
        if(!this.top)
            return null
        let poppedValue= this.top.value
        this.top= this.top.next
    }
 }

 let pilha=new StackLInked()
    pilha.push(10)
    pilha.push(30)



class StackArray{
    constructor(){
        this.items=[]
    }

    push(element){
        this.items.push(element)
    }
}

let pilhaArray= new StackArray()
pilhaArray.push(10)