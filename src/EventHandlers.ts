import {
  FilecoinWarmStorageService,
  type DataSetCreated,
  type PieceAdded,
  type FaultRecord,
  type ServiceTerminated,
} from "generated";

FilecoinWarmStorageService.DataSetCreated.handler(async ({ event, context }) => {
  const entity: DataSetCreated = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: BigInt(event.block.timestamp),
    dataSetId: event.params.dataSetId,
    providerId: event.params.providerId,
    pdpRailId: event.params.pdpRailId,
    cacheMissRailId: event.params.cacheMissRailId,
    cdnRailId: event.params.cdnRailId,
    payer: event.params.payer,
    serviceProvider: event.params.serviceProvider,
    payee: event.params.payee,
    metadataKeys: event.params.metadataKeys,
    metadataValues: event.params.metadataValues,
  };
  context.DataSetCreated.set(entity);
});

FilecoinWarmStorageService.PieceAdded.handler(async ({ event, context }) => {
  const entity: PieceAdded = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: BigInt(event.block.timestamp),
    dataSetId: event.params.dataSetId,
    pieceId: event.params.pieceId,
    pieceCidData: event.params.pieceCid,
    keys: event.params.keys,
    values: event.params.values,
  };
  context.PieceAdded.set(entity);
});

FilecoinWarmStorageService.FaultRecord.handler(async ({ event, context }) => {
  const entity: FaultRecord = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: BigInt(event.block.timestamp),
    dataSetId: event.params.dataSetId,
    periodsFaulted: event.params.periodsFaulted,
    deadline: event.params.deadline,
  };
  context.FaultRecord.set(entity);
});

FilecoinWarmStorageService.ServiceTerminated.handler(async ({ event, context }) => {
  const entity: ServiceTerminated = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: BigInt(event.block.timestamp),
    dataSetId: event.params.dataSetId,
  };
  context.ServiceTerminated.set(entity);
});
