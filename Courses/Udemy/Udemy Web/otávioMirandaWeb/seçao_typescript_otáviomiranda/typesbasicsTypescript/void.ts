function semretorno(): void {
    console.log("Sem retorno");
}

semretorno(); // undefined


function semretorno2(...args: string[]): void {
  console.log(args.join(", ")); 
}