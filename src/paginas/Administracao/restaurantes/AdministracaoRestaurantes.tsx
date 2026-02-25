import { useEffect, useState } from "react";
import IRestaurante from "../../../interfaces/IRestaurante";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import http from "../../../http";
import { Link as RouterLink } from "react-router-dom";

const AdministracaoRestaurantes = () => {
  const [restaurante, setRestaurantes] = useState<IRestaurante[]>([]);

  useEffect(() => {
    http
      .get<IRestaurante[]>("restaurantes/")
      .then((resposta) => setRestaurantes(resposta.data));
  }, []);

  const excluir = (restauranteAhSerExcluirdo: IRestaurante) => {
    http.delete(`restaurantes/${restauranteAhSerExcluirdo.id}/`).then(() => {
      const listaRestaurante = restaurante.filter(
        (restaurante) => restaurante.id !== restauranteAhSerExcluirdo.id,
      );
      setRestaurantes([...listaRestaurante]);
    });
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Nome</TableCell>
            <TableCell>Edital</TableCell>
            <TableCell>Excluir</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {restaurante.map((restaurante) => (
            <TableRow key={restaurante.id}>
              <TableCell>{restaurante.nome}</TableCell>
              <TableCell>
                [
                <RouterLink to={`/admin/restaurantes/${restaurante.id}`}>
                  editar
                </RouterLink>
                ]
              </TableCell>
              <TableCell>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => excluir(restaurante)}
                >
                  Excluir
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
export default AdministracaoRestaurantes;
