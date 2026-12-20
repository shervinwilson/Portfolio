import {PublishIcon} from '@sanity/icons/Publish'
import {Button, Flex} from '@sanity/ui'
import {
  useDocumentOperation,
  useDocumentPairPermissions,
  useEditState,
  usePerspective,
  useSyncState,
  useValidationStatus,
} from 'sanity'
import type {ReactElement} from 'react'

interface DocumentLayoutProps {
  documentId: string
  documentType: string
  renderDefault: (props: DocumentLayoutProps) => ReactElement
}

export function TopPublishDocumentLayout(props: DocumentLayoutProps) {
  const {documentId, documentType} = props
  const {publish} = useDocumentOperation(documentId, documentType)
  const editState = useEditState(documentId, documentType)
  const syncState = useSyncState(documentId, documentType)
  const validationTargetId =
    editState.version?._id ??
    editState.draft?._id ??
    editState.published?._id ??
    documentId
  const validationStatus = useValidationStatus(validationTargetId, documentType, true)
  const [permissions, isPermissionsLoading] = useDocumentPairPermissions({
    id: documentId,
    type: documentType,
    permission: 'publish',
  })
  const {selectedPerspectiveName} = usePerspective()

  const hasValidationErrors = validationStatus.validation.some(
    (marker) => marker.level === 'error',
  )
  const isDraftPerspective = selectedPerspectiveName === undefined
  const canPublish =
    isDraftPerspective &&
    !editState.liveEdit &&
    !publish.disabled &&
    !syncState.isSyncing &&
    !validationStatus.isValidating &&
    !hasValidationErrors &&
    !isPermissionsLoading &&
    permissions?.granted === true
  const disabledReason = isPermissionsLoading
    ? 'Checking publish permission'
    : permissions?.granted !== true
      ? 'You do not have permission to publish'
      : syncState.isSyncing
        ? 'Waiting for changes to sync'
        : validationStatus.isValidating
          ? 'Waiting for validation to finish'
          : hasValidationErrors
            ? 'Fix validation errors before publishing'
            : publish.disabled
              ? 'There are no publishable changes yet'
              : undefined

  return (
    <div
      style={{
        display: 'flex',
        flex: '1 1 0',
        flexDirection: 'column',
        minHeight: 0,
        minWidth: 0,
      }}
    >
      {isDraftPerspective && !editState.liveEdit && (
        <Flex justify="flex-end" padding={3}>
          <Button
            disabled={!canPublish}
            icon={PublishIcon}
            onClick={() => publish.execute()}
            text="Publish"
            tone="positive"
            title={disabledReason}
          />
        </Flex>
      )}
      <div style={{flex: '1 1 0', minHeight: 0, minWidth: 0}}>
        {props.renderDefault(props)}
      </div>
    </div>
  )
}
