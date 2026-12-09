import React, { useState, useContext } from "react";
import { Brightness7, Brightness4 } from '@mui/icons-material';
import { Box, Typography, Container, IconButton } from "@mui/material";
import { getEmptyPerson, isEmptyPerson, calculatePayback } from "./utils";
import Expenses from "./Expenses";
import ThemeContext from "../ThemeContext";
import Payback from "./Payback";


function CostSharing() {
  const [personList, setPersonList] = useState([getEmptyPerson()]);
  const [total, setTotal] = useState(0);
  const [paybackList, setPaybackList] = useState([]);
  const { isDarkMode, toggleMode } = useContext(ThemeContext);

  const editPerson = (i, field, value) => {
    setPersonList((personList) => {
      let filledOutPersonList = personList
        .map((person, j) => {
          if (i === j) {
            return {
              ...person,
              [field]: value,
            };
          } else {
            return person;
          }
        })
        .filter((person) => !isEmptyPerson(person));

      const [paybackList, total] = calculatePayback(filledOutPersonList);
      setTotal(total);
      setPaybackList(paybackList);

      return [...filledOutPersonList, getEmptyPerson()];
    });
  };

  return (
    <>
      <Container maxWidth="sm">
        <Box mt={5} sx={{ textAlign: "center" }}>
          <section>
            <Typography variant="h4">Cost Sharing
              <IconButton onClick={toggleMode}>
                {isDarkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Typography>
          </section>
          <section>
            <Box mt={4}>
              <Expenses
                personList={personList}
                editPerson={editPerson}
                total={total}
              />
            </Box>

            <Box mt={5} mb={5}>
              <Payback paybackList={paybackList} />
            </Box>
          </section>
        </Box>
      </Container>
    </>
  );
}

export default CostSharing;
