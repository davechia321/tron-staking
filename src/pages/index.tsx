import React from "react";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, TextField, Typography } from "@mui/material";

import { tips } from "../utils";
import { Layout } from "../components/layout";
import { GlobalSpacing } from "../components/layout/common";
import { useGlobalContext } from "../provider";
import { apiNotification } from "../utils/errorNotification";
import { ValidateError } from "../utils/customError";

const Dashboard = () => {
	const [state, { dispatch, sendTransaction }]: GlobalContextType = useGlobalContext();
	const [toAddress, setToAddress] = useState<string>("");
	const [sendAmount, setSendAmount] = useState<number>(0);

	const handleSendTransaction = async () => {
		try {
			if (state.walletStatus !== 2) {
				throw new ValidateError("Please wallet connect!");
			}

			if (state.balance < sendAmount) {
				throw new ValidateError("Please enter amount again!");
			}

			dispatch({ type: 'loading', payload: true });
			await sendTransaction(toAddress, sendAmount);

			tips("success", "Send token successed!");
			dispatch({ type: 'loading', payload: false });
		} catch (err: any) {
			dispatch({ type: 'loading', payload: false });
			apiNotification(err, "Transaction send failed!")
		}
	}

	return (
		<Layout>
			<GlobalSpacing>
				<DashboardWrapper>
					<TextField required value={toAddress}
						label="To Address" variant="standard"
						onChange={({ target }) => { setToAddress(target.value) }}
					/>

					<TextField required
						type="number" value={sendAmount}
						label="Send Amount" variant="standard"
						onChange={({ target }) => { setSendAmount(Number(target.value)) }}
					/>

					<Stack direction="row" justifyContent="end">
						<SendButton onClick={handleSendTransaction}>
							<Typography variant="body2">
								Send Token
							</Typography>
						</SendButton>
					</Stack>
				</DashboardWrapper>
			</GlobalSpacing>
		</Layout>
	)
}

const DashboardWrapper = styled(Stack)(({ theme }) => ({
	maxWidth: 800,
	width: "100%",
	margin: "0px auto",
	padding: "30px 0px",

	gap: 30,
	display: "flex",
	flexDirection: "column",
}))

const SendButton = styled(Stack)(({ theme }) => ({
	padding: '8px 15px',
	borderLeftWidth: 2,
	borderRightWidth: 2,
	borderStyle: "solid",
	borderColor: theme.palette.common.buttonBg,
	transform: 'translate(0, 0) rotate(0) skewX(-30deg) skewY(0) scaleX(1) scaleY(1)',

	cursor: "pointer",
	userSelect: "none",
	textAlign: "center",
	transition: "all 300ms",

	p: {
		color: theme.palette.common.white,
		transform: 'translate(0, 0) rotate(0) skewX(30deg) skewY(0) scaleX(1) scaleY(1)',
	},

	'&:hover': {
		backgroundColor: theme.palette.common.buttonBg,

		p: {
			color: theme.palette.common.black,
		},
	},

	[theme.breakpoints.down('lg')]: {
		padding: '10px 20px',
	},

	[theme.breakpoints.down('md')]: {
		padding: '8px 15px',
	},
}))

export { Dashboard };