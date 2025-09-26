map = []
queens = []

class Queen {
    constructor(cords){
        this.cords=cords
    }
}
class Map {
    constructor(xLenght, yLenght){
        // generate columns
        this.columns = document.createElement("div")
        this.columns.setAttribute("class","map")
        this.xLenght=xLenght
        this.yLenght=yLenght

        for(var y=0; y<yLenght; y++){
            var column = document.createElement("div")
            column.setAttribute("class","column")
            for(var x=0; x<xLenght; x++){
                var cell = document.createElement("div")
                cell.setAttribute("class","cell")
                cell.setAttribute("id",y+""+x)

                cell.addEventListener("click", function(){
                    switch(this.getAttribute("class")){
                        case "cell":
                            this.setAttribute("class", "cross")
                            break;
                        case "cross":
                            this.setAttribute("class", "queen")
                            break;
                        case "queen":
                            this.setAttribute("class", "cell")
                            break;
                    }

                })
                column.appendChild(cell)
            }
            this.columns.appendChild(column)
        }
        
        document.body.appendChild(this.columns)
    }
}
const carte = new Map(10,10)
