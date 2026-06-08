function generateInputs(){

    let p = parseInt(document.getElementById("p").value);

    let r = parseInt(document.getElementById("r").value);

    let div = document.getElementById("inputs");

    let html = "";


// Allocation Matrix

html += "<h3>Allocation Matrix</h3>";

html += "<table>";

for(let i=0;i<p;i++){

    html += "<tr>";

    for(let j=0;j<r;j++){

        html += `<td>
        <input type='number'
        id='a${i}${j}'>
        </td>`;
    }

    html += "</tr>";
}

html += "</table>";


// Maximum Matrix

html += "<h3>Maximum Matrix</h3>";

html += "<table>";

for(let i=0;i<p;i++){

    html += "<tr>";

    for(let j=0;j<r;j++){

        html += `<td>
        <input type='number'
        id='m${i}${j}'>
        </td>`;
    }

    html += "</tr>";
}

html += "</table>";


// Available Resources

html += "<h3>Available Resources</h3>";

for(let j=0;j<r;j++){

    html += `
    <input type='number'
    id='av${j}'> `;
}

div.innerHTML = html;
}



function calculate(){

    let p = parseInt(document.getElementById("p").value);

    let r = parseInt(document.getElementById("r").value);

    let alloc = [];

    let max = [];

    let need = [];

    let avail = [];


// Allocation Matrix

for(let i=0;i<p;i++){

    alloc[i] = [];

    for(let j=0;j<r;j++){

        alloc[i][j] =
        parseInt(
        document.getElementById(`a${i}${j}`).value);
    }
}


// Maximum Matrix

for(let i=0;i<p;i++){

    max[i] = [];

    for(let j=0;j<r;j++){

        max[i][j] =
        parseInt(
        document.getElementById(`m${i}${j}`).value);
    }
}


// Available Resources

for(let j=0;j<r;j++){

    avail[j] =
    parseInt(
    document.getElementById(`av${j}`).value);
}


// Need Matrix

for(let i=0;i<p;i++){

    need[i] = [];

    for(let j=0;j<r;j++){

        need[i][j] =
        max[i][j] - alloc[i][j];
    }
}


// Banker's Algorithm

let finish = Array(p).fill(false);

let safeSeq = [];

let work = [...avail];

let count = 0;

while(count < p){

    let found = false;

    for(let i=0;i<p;i++){

        if(finish[i] == false){

            let possible = true;

            for(let j=0;j<r;j++){

                if(need[i][j] > work[j]){

                    possible = false;

                    break;
                }
            }

            if(possible){

                for(let j=0;j<r;j++){

                    work[j] += alloc[i][j];
                }

                safeSeq.push("P"+i);

                finish[i] = true;

                found = true;

                count++;
            }
        }
    }

    if(found == false){

        break;
    }
}


// Output

let output = "";

output += "NEED MATRIX\n\n";

for(let i=0;i<p;i++){

    output += "P"+i+" : ";

    for(let j=0;j<r;j++){

        output += need[i][j] + " ";
    }

    output += "\n";
}


output += "\n";


if(count == p){

    output += "SYSTEM IS IN SAFE STATE\n\n";

    output += "SAFE SEQUENCE:\n";

    output += safeSeq.join(" → ");
}

else{

    output +=
    "SYSTEM IS IN UNSAFE STATE";
}

document.getElementById("output").innerText =
output;

} 
