class Node{   //classe do nó(nó=oobjeto)
    constructor(value){
        this.value=value
        this.next=null
        this.previous=null
    }
}

class DoublyLinkedList{
    constructor(){
        this.head=null //head=primeiro elemento
        this.last=null//ultimo
        this.length=0//caracteristica da lista
    }

    insertFirst(value){//inserir o primeiro valor
        let newNode= new Node (value)
        if(!this.head){
            this.head= newNode
            this.last=newNode
        }else{
            newNode.next=this.head
            this.head.previous=newNode
            this.head=newNode
        }
        this.length++
    }

    insertLast(value){//ultimo valor
        let newNode=new Node(value)
        if(!this.last){
            this.head= newNode
            this.last= newNode
        }else{
            this.last.next=newNode
            newNode.previous=this.last
            this.last=newNode
        }
        this.length++
    }

    insertAt(index, value){
        if(index<0 || index>this.length){
            throw new RangeError("Indice fora dos limites")
        }
        if(index===0){
            return this.insertFirst(value)
        }
        let actual=this.head
        for(let i=0; i<index;i++){
            actual=actual.next
        }
        let newNode=new Node(value)
        let previous= actual.previous

        previous.next=newNode
        newNoda=previous
        newNode.next=actual
        actual.previous=newNode

        this.length++
    }

}//tudo acima disso é conceitual
let lista=new DoublyLinkedList()
lista.insertFirst(10)
lista.insertFirst(5)
lista.insertLast(20)

lista.insertLast(2, '15')