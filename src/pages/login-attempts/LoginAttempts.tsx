import { Badge, IBadge } from "@components/badge/Badge";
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

const loginMethodBadges: Record<
    string,
    { label: string; variant: IBadge["variant"] }
> = {
    local: { label: "Lokāli", variant: "warning" },
    nextbyte: { label: "NextBytes", variant: "info" },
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
                cell: ({ getValue }) => {
                    const method = getValue();
                    const badge = loginMethodBadges[method];

                    if (!badge) {
                        return method;
                    }

                    return <Badge variant={badge.variant}>{badge.label}</Badge>;
                },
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
