class Node{   //classe do nó(nó=oobjeto)
    constructor(value){
        this.value=value
        this.next=null
    }
}

class LinkedList{
    constructor(){
        this.head=null //head=primeiro elemento
        this.length=0//caracteristica da lista
    }

    insertFirst(value){//inserir o primeiro valor
        let newNode= new Node
        (value)
        newNode.next=this.head
        this.head=newNode
        this.length++
    }

    insertLast(value){//ultimo valor
        let newNode=new Node(value)
        if(!this.head){
            this.head= newNode
        }else{
            let actual=this.head

            while(actual.next){
                actual=actual.next
            }
            actual.next=newNode
        }
        this.length++
    }
}//tudo acima disso é conceitual, não tem valores ainda, feito para mostrar a estrutura do funcionamento

let lista=new LinkedList()
lista.insertFirst(10)//inicialmente head
lista.insertFirst(5)//depois esse se torna head, e o 10 se torna x1
lista.insertLast(20)//5 se torna x2, 20 é x3, lista lenght=3