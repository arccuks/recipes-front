import { ButtonCircle } from "@/components/buttons/ButtonCircle";
import {
    CheckmarkFilled,
    CheckmarkFilledError,
    Renew,
} from "@carbon/icons-react";
import { createTableColumnHelper } from "@components/table/tableFeatures";
import { TableForm } from "@components/form/TableForm";
import { TooltipWrapper } from "@components/tooltip/TooltipWrapper";
import { useEffect, useMemo, useState } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { ILoginAttempt } from "../../interfaces/ILoginAttempt";
import { displayDate } from "../../utils/DateUtils";
import { getTooltipProps } from "../../utils/Tooltip";

const columnHelper = createTableColumnHelper<ILoginAttempt>();

const loginMethodLabels: Record<string, string> = {
    local: "Lokāli",
    nextbyte: "NextBytes",
};

const LoginAttempts = () => {
    const endpoint = "login-attempts";
    const [hovering, setHovering] = useState(false);

    const { list, data, loading } = useApi<ILoginAttempt, ILoginAttempt>({
        endpoint,
    });

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("id", {
                header: "Id",
            }),
            columnHelper.accessor("ip", {
                header: "IP",
            }),
            columnHelper.accessor("username", {
                header: "Lietotājvārds",
            }),
            columnHelper.accessor("method", {
                header: "Metode",
                cell: ({ getValue }) =>
                    loginMethodLabels[getValue()] ?? getValue(),
            }),
            columnHelper.accessor("attemptTime", {
                header: "Kad",
                cell: ({ getValue }) => displayDate(getValue()),
            }),
            columnHelper.accessor("success", {
                header: "Veiksmīgs",
                cell: ({ getValue }) => {
                    if (getValue()) {
                        return (
                            <CheckmarkFilled
                                className="text-(--color-success)"
                                {...getTooltipProps({ tooltip: "Veiksmīgi" })}
                            />
                        );
                    }

                    return (
                        <CheckmarkFilledError
                            className="text-(--color-error)"
                            {...getTooltipProps({ tooltip: "Neveiksmīgi" })}
                        />
                    );
                },
            }),
        ];
    }, []);

    useEffect(() => {
        list();
    }, [list]);

    const tooltipId = "login-attempt";
    const getTooltip = () => {
        if (loading) {
            return "Notiek datu ielāde...";
        }
        if (hovering) {
            return "Ielādēt datus";
        }
    };

    const headerAction = () => {
        return (
            <>
                <ButtonCircle
                    onClick={() => list()}
                    tooltip={{
                        tooltip: getTooltip(),
                        tooltipId,
                    }}
                    onMouseEnter={() => setHovering(true)}
                    onTouchStart={() => setHovering(true)}
                    onMouseLeave={() => setHovering(false)}
                    onTouchEnd={() => setHovering(false)}
                >
                    <Renew
                        className={`text-(--color-text-primary) cursor-pointer transition-transform ${
                            loading ? "animate-spin" : ""
                        }`}
                        size={20}
                    />
                </ButtonCircle>
                <TooltipWrapper
                    id={tooltipId}
                    isOpen={loading || hovering}
                    className="z-10"
                />
            </>
        );
    };

    return (
        <TableForm
            titleRoute={routes.loginAttempts}
            data={data}
            columns={columns}
            headerAction={headerAction()}
            loading={loading}
        />
    );
};

export default LoginAttempts;
