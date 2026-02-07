var mes_nacimiento;
var mes_nacimiento_numero;
var dia_nacimiento;
var ano_curso = new Date().getFullYear();

const MENSAJE_INICIAL = 'Ingrese el mes de nacimeinto, puede usar numeros o el nombre del mes ';
const MENSAJE_TEXTO = 'Ingrese el mes de nacimeinto, usa el nombre del mes';
const MENSAJE_NUMERO = 'Ingrese el mes de nacimeinto, usa el numero del mes';

const ERROR_MES_TEXTO = 'El mes de nacimiento ingresado es incorrecto ';
const ERROR_MES_NUMERO = 'El mes de nacimiento ingresado es incorrecto ';

const MENSAJE_DIA = 'Ingrese el dia de su nacimiento, este debe de ser el dia en numero';

const ERROR_DIA_INICIO = 'Por favor ingresar el dia de nacimiento';
const ERROR_DIA_NUMERO = 'El dia de nacimeinto ingresado es incorrecto ';

const ARIES = 'Aries';
const TAURO = 'Tauro';
const GEMINIS = 'Geminis';
const CANCER = 'Cancer';
const LEO = 'Leo';
const VIRGO = 'Virgo';
const LIBRA = 'Libra';
const ESCORPIO = 'Escorpio';
const SAGITARIO = 'Sagitario';
const CAPRICORNIO = 'Capricornio';
const ACUARIO = 'Acuario';
const PISCIS = 'Piscis';

const MENSAJE_SIGNO = 'Tu signo zodiacal es ';



mes_nacimiento = prompt(MENSAJE_INICIAL).toLowerCase();

while (mes_nacimiento === "") {
    mes_nacimiento = prompt(MENSAJE_INICIAL).toLowerCase();

}

if (isNaN(mes_nacimiento)) {
    mes_nacimiento_numero = asignacion_mes_nombre(mes_nacimiento);

    while (mes_nacimiento_numero === 0) {
        mes_nacimiento = prompt(MENSAJE_TEXTO).toLowerCase();
        mes_nacimiento_numero = asignacion_mes_nombre(mes_nacimiento);
    }

} else {
    mes_nacimiento_numero = asignacion_mes_numero(parseInt(mes_nacimiento));

    while (mes_nacimiento_numero === 0) {
        mes_nacimiento = prompt(MENSAJE_NUMERO).toLowerCase();
        mes_nacimiento_numero = asignacion_mes_numero(parseInt(mes_nacimiento));
    }
}

function asignacion_mes_nombre(mes_nacimiento) {
    switch (mes_nacimiento) {
        case 'enero':
            return 1;
        case 'febrero':
            return  2;
        case 'marzo':
            return  3;
        case 'abril':
            return  4;
        case 'mayo':
            return  5;
        case 'junio':
            return  6;
        case 'julio':
            return  7;
        case 'agosto':
            return  8;
        case 'septiembre':
            return  9;
        case 'octubre':
            return  10;
        case 'noviembre':
            return  11;
        case 'diciembre':
            return  12;
        default:
            alert(ERROR_MES_TEXTO + mes_nacimiento);
            return 0;
    }
}

function asignacion_mes_numero(mes_nacimiento) {
    if(mes_nacimiento > 12 || mes_nacimiento <= 0){
        alert(ERROR_MES_NUMERO + mes_nacimiento);
        return 0;
    } else {
        return mes_nacimiento;
    }
}

//Calcular el ultimo dia del mes
var ultimo_dia_mes = new Date(ano_curso, mes_nacimiento_numero, 0).getDate();

//Obtener el dia de nacimiento del usuario en numero
dia_nacimiento = parseInt(prompt(MENSAJE_DIA));

while (isNaN(dia_nacimiento) || dia_nacimiento === "") {
    alert(ERROR_DIA_INICIO);
    dia_nacimiento = parseInt(prompt(MENSAJE_DIA));
}

while (dia_nacimiento <=0 || dia_nacimiento > ultimo_dia_mes) {
    alert(ERROR_DIA_NUMERO + dia_nacimiento);
    dia_nacimiento = parseInt(prompt(MENSAJE_DIA));
}

if ((mes_nacimiento_numero === 3 && dia_nacimiento >= 21) || (mes_nacimiento_numero === 4 && dia_nacimiento <= 20)){
    alert(MENSAJE_SIGNO + ARIES);
} else if ((mes_nacimiento_numero === 4 && dia_nacimiento >= 21) || (mes_nacimiento_numero === 5 && dia_nacimiento <= 20)){
    alert(MENSAJE_SIGNO + TAURO);
} else if ((mes_nacimiento_numero === 5 && dia_nacimiento >= 21) || (mes_nacimiento_numero === 6 && dia_nacimiento <= 20)){
    alert(MENSAJE_SIGNO + GEMINIS);
} else if ((mes_nacimiento_numero === 6 && dia_nacimiento >= 21) || (mes_nacimiento_numero === 7 && dia_nacimiento <= 22)){
    alert(MENSAJE_SIGNO + CANCER);
} else if ((mes_nacimiento_numero === 7 && dia_nacimiento >= 23) || (mes_nacimiento_numero === 8 && dia_nacimiento <= 23)){
    alert(MENSAJE_SIGNO + LEO);
} else if ((mes_nacimiento_numero === 8 && dia_nacimiento >= 24) || (mes_nacimiento_numero === 9 && dia_nacimiento <= 22)){
    alert(MENSAJE_SIGNO + VIRGO);
} else if ((mes_nacimiento_numero === 9 && dia_nacimiento >= 23) || (mes_nacimiento_numero === 10 && dia_nacimiento <= 23)){
    alert(MENSAJE_SIGNO + LIBRA);
} else if ((mes_nacimiento_numero === 10 && dia_nacimiento >= 24) || (mes_nacimiento_numero === 11 && dia_nacimiento <= 22)){
    alert(MENSAJE_SIGNO + ESCORPIO);
} else if ((mes_nacimiento_numero === 11 && dia_nacimiento >= 23) || (mes_nacimiento_numero === 12 && dia_nacimiento <= 21)){
    alert(MENSAJE_SIGNO + SAGITARIO);
} else if ((mes_nacimiento_numero === 12 && dia_nacimiento >= 22) || (mes_nacimiento_numero === 1 && dia_nacimiento <= 20)){
    alert(MENSAJE_SIGNO + CAPRICORNIO);
} else if ((mes_nacimiento_numero === 1 && dia_nacimiento >= 21) || (mes_nacimiento_numero === 2 && dia_nacimiento <= 19)){
    alert(MENSAJE_SIGNO + ACUARIO);
} else {
    alert(MENSAJE_SIGNO + PISCIS);
}