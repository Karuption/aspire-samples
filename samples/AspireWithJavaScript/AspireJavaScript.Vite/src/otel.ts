import { defaultResource, resourceFromAttributes } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";
import {
    SimpleSpanProcessor,
    WebTracerProvider,
} from "@opentelemetry/sdk-trace-web";
import { metrics, trace } from "@opentelemetry/api";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";
import { FetchInstrumentation } from "@opentelemetry/instrumentation-fetch";
import { registerInstrumentations } from "@opentelemetry/instrumentation";
import { DocumentLoadInstrumentation } from "@opentelemetry/instrumentation-document-load";
import {
    MeterProvider,
    PeriodicExportingMetricReader,
} from "@opentelemetry/sdk-metrics";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-proto";

const setupOTelSDK = () => {
    const traceUrl = (window as any).OTEL_EXPORTER_OTLP_ENDPOINT;
    const traceHeaders = JSON.parse((window as any).OTEL_EXPORTER_OTLP_HEADERS as string);

    const resource = defaultResource().merge(
        resourceFromAttributes({
            [ATTR_SERVICE_NAME]: (window as any).OTEL_SERVICE_NAME,
        }),
    );

    const traceExporter = new OTLPTraceExporter({
        url: `${traceUrl}/v1/traces`,
        headers: traceHeaders,
    });

    const tracerProvider = new WebTracerProvider({
        resource: resource,
        spanProcessors: [new SimpleSpanProcessor(traceExporter)]
    });

    tracerProvider.register();
    trace.setGlobalTracerProvider(tracerProvider);

    // const metricExporter = new OTLPMetricExporter({
    //     url: "http://localhost:7070/v1/metrics",
    //     headers: {},
    // });
    // const metricReader = new PeriodicExportingMetricReader({
    //     exporter: metricExporter,
    //     // Default is 60000ms (60 seconds). Set to 10 seconds for demonstrative purposes only.
    //     exportIntervalMillis: 10000,
    // });

    // const meterProvider = new MeterProvider({
    //     resource: resource,
    //     readers: [metricReader],
    // });

    // metrics.setGlobalMeterProvider(meterProvider);

    registerInstrumentations({
        instrumentations: [
            new FetchInstrumentation({
                propagateTraceHeaderCorsUrls: [
                    "*",
                ],
            }),
            new DocumentLoadInstrumentation(),
        ],
    });
};

export { setupOTelSDK };