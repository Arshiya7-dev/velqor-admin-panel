'use client'

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

const suggestions = [
    {
        question: "Why did MRR grow?",
        answer: "MRR increased by 4.8% compared to last month, mainly driven by new subscriptions and plan upgrades."
    },
    {
        question: "What is churn this month?",
        answer: "Customer churn is currently 1.9%, down from 2.2% last month. This indicates an improvement in customer retention."
    },
    {
        question: "Which renewals are due?",
        answer: "You have several upcoming renewals to review. Check your subscription renewal list for the latest customer details."
    }
]

export default function InsightsAssistant() {
    const [activeQuestion, setActiveQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const timerRef = useRef(null);

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    const handleQuestionClick = (item) => {
        clearTimeout(timerRef.current);

        setActiveQuestion(item.question);
        setAnswer("");
        setIsLoading(true);

        timerRef.current = setTimeout(() => {
            setAnswer(item.answer);
            setIsLoading(false);
        }, 1500);
    }

    return (
        <Box
            sx={{
                minHeight: 500,
                height: "100%",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",
                p: 3,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.06)",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 17,
                        fontWeight: 600,
                    }}
                >
                    Insights assistant
                </Typography>

                <Box
                    sx={{
                        px: 1.5,
                        py: 0.6,
                        bgcolor: "action.selected",
                        borderRadius: "7px",
                    }}
                >
                    <Typography
                        sx={{
                            color: "info.main",
                            fontSize: 12,
                            fontWeight: 600,
                        }}
                    >
                        Demo
                    </Typography>
                </Box>
            </Stack>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 5,
                }}
            >
                <Box
                    sx={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #E0F2FE 0%, #7DD3FC 40%, #0284C7 100%)",
                        boxShadow: "0 10px 35px rgba(56,189,248,0.4)",
                    }}
                />
            </Box>

            <Typography
                sx={{
                    color: "text.secondary",
                    fontSize: 12,
                    textAlign: "center",
                    mt: 3,
                    lineHeight: 1.8,
                    maxWidth: 280,
                    alignSelf: "center",
                }}
            >
                Ask about MRR, churn, renewals or your quarterly target.
            </Typography>

            <Stack
                spacing={1.2}
                sx={{
                    alignItems: "center",
                    mt: 4.5,
                }}
            >
                {suggestions.map((item) => (
                    <Button
                        key={item.question}
                        variant="outlined"
                        onClick={() => handleQuestionClick(item)}
                        sx={{
                            color: "text.primary",
                            borderColor: "divider",
                            borderRadius: "30px",
                            px: 2.2,
                            py: 2.9,
                            fontSize: 12,
                            fontWeight: 500,
                            textTransform: "none",
                            whiteSpace: "nowrap",

                            "&:hover": {
                                borderColor: "info.main",
                                bgcolor: "action.hover",
                            },

                            ".dark &": {
                                color: "#E2E8F0",
                                borderColor: "rgba(255,255,255,0.2)",
                            },
                        }}
                    >
                        {item.question}
                    </Button>
                ))}
            </Stack>

            {(activeQuestion || isLoading || answer) && (
                <Box
                    sx={{
                        mt: 2.5,
                        p: 1.5,
                        bgcolor: "action.hover",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        textAlign: "center",
                    }}
                >
                    {activeQuestion && (
                        <Typography
                            sx={{
                                color: "info.main",
                                fontSize: 12,
                                fontWeight: 600,
                                mb: 1,
                            }}
                        >
                            {activeQuestion}
                        </Typography>
                    )}

                    {isLoading ? (
                        <Typography
                            sx={{
                                color: "text.secondary",
                                fontSize: 12,
                            }}
                        >
                            Thinking...
                        </Typography>
                    ) : (
                        <Typography
                            sx={{
                                color: "text.primary",
                                fontSize: 12,
                                lineHeight: 1.7,
                            }}
                        >
                            {answer}
                        </Typography>
                    )}
                </Box>
            )}

            <Box sx={{ mt: "auto", pt: 3 }}>
                <OutlinedInput
                    fullWidth
                    readOnly
                    placeholder="Ask anything about this dashboard"
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton
                                size="small"
                                sx={{
                                    width: 30,
                                    height: 30,
                                    bgcolor: "primary.main",
                                    color: "#FFFFFF",
                                    "&:hover": {
                                        bgcolor: "primary.dark",
                                    },
                                }}
                            >
                                <ArrowUpwardIcon sx={{ fontSize: 17 }} />
                            </IconButton>
                        </InputAdornment>
                    }
                    sx={{
                        height: 46,
                        bgcolor: "background.default",
                        borderRadius: "16px",
                        color: "text.primary",
                        fontSize: 11,

                        "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "divider",
                        },

                        "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "text.disabled",
                        },

                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "primary.main",
                            borderWidth: 1.5,
                        },

                        "& input": {
                            py: 1.5,
                            px: 1.5,
                        },

                        "& input::placeholder": {
                            color: "text.secondary",
                            opacity: 1,
                        },
                    }}
                />
            </Box>
        </Box>
    )
}