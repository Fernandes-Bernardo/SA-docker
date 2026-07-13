export type acesso = {
    id?: number,
    pessoaId: number,
    areaId: number,
    tipo: string,
    dataHora: string

}

export function acesso(obj: any): obj is acesso {
    return typeof obj.pessoaId === "number" && typeof obj.areaId === "number" && obj.tipo === "string" && obj.dataHora === "string";
}