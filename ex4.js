let age=parseInt(prompt("donner votre age"));
if(isNaN(age))
    {
        alert("veuillez saisir un entier valide");
    }
    else if(age<1|| age>120)
        alert("veuillez saisir un age valide");
    else{
        if(age>=1 && age<=6)
            alert("vous etes un jeune enfant");
        else if(age>=7 && age<=11)
            alert("vous etes un enfant qui a  atteint l'age de la raison");
        else if(age>=12 && age<=17)
            alert("vous etes un adolescent");
        else
            alert("vous etes adulte");

    }
    
