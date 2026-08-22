//Date
    // Criar uma data com a data e hora atuais
    const agora = new Date();
    console.log('Data e hora atuais:', agora);

    // Criar uma data específica
    const dataEspecifica = new Date('2024-09-01T10:00:00');
    console.log('Data específica:', dataEspecifica);

// manipular datas
    // Criar uma data com ano, mês e dia
    const data = new Date(2024, 8, 1); // Nota: Mês é baseado em zero, então 8 é setembro
    console.log('Data com ano, mês e dia:', data);

    // Obter partes da data
    console.log('Ano:', data.getFullYear());
    console.log('Mês:', data.getMonth()); // Mês é baseado em zero
    console.log('Dia do mês:', data.getDate());

    // Definir partes da data
    data.setFullYear(2025);
    data.setMonth(11); // Dezembro
    data.setDate(25);
    console.log('Data alterada:', data);




    
//
const data2 = new Date(2005, 2, 19, 15, 0, 10)
console.log(data2.toString())




const dataToday = new Date()
const diaSemana = dataToday.getDay()
console.log(diaSemana) // dia ..... numero    
