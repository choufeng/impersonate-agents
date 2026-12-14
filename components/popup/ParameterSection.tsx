import ParameterRow from "./ParameterRow";
import SearchableSelect from "./SearchableSelect";
import type { TempOverride } from "../../lib/types";
import { useI18n } from "../../lib/I18nProvider";

interface ParameterSectionProps {
  title: string;
  params: TempOverride[];
  tempOverrides: Map<string, boolean>;
  tempValueOverrides: Map<string, string>;
  onValueChange: (key: string, value: string) => void;
  onToggleChange: (key: string, enabled: boolean) => void;
  onResetParameter: (key: string) => void;
  onResetAllParameters: () => void;
  onRemoveParameter?: (id: string) => void;
  onAddParameter?: (id: string) => void;
  addOptions?: Array<{ id: string; label: string; description?: string }>;
  forceShowReset?: boolean;
}

export default function ParameterSection({
  title,
  params,
  tempOverrides,
  tempValueOverrides,
  onValueChange,
  onToggleChange,
  onResetParameter,
  onResetAllParameters,
  onRemoveParameter,
  onAddParameter,
  addOptions,
  forceShowReset = false,
}: ParameterSectionProps) {
  const { t } = useI18n();
  const isOptySection = params.length > 0 && params[0].isOpty;
  const hasOverrides =
    (!isOptySection && tempValueOverrides.size > 0) ||
    (isOptySection && tempOverrides.size > 0) ||
    forceShowReset;

  return (
    <div className="card bg-base-100 shadow-sm rounded-lg overflow-hidden">
      <div className="card-body p-3">
        <h2 className="card-title text-base">{title}</h2>

        <div className="space-y-1">
          {params.map((param) => (
            <ParameterRow
              key={param.id ?? param.key}
              param={param}
              onValueChange={onValueChange}
              onToggleChange={onToggleChange}
              onResetParameter={onResetParameter}
              onRemove={onRemoveParameter}
              removeTitle={t("popup.removeParameter")}
            />
          ))}
        </div>

        {onAddParameter && addOptions && (
          <SearchableSelect
            options={addOptions}
            value=""
            onChange={onAddParameter}
            placeholder={t("popup.addParameter")}
          />
        )}

        {hasOverrides && (
          <div className="card-actions">
            <button
              className="btn btn-ghost text-warning"
              onClick={onResetAllParameters}
            >
              {t("popup.resetAll")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
