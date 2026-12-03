import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { WorkspaceThemeToggle } from "components/WorkspaceAppearance";

export default function IllustrationLayout({
  header,
  title,
  description,
  illustration = {},
  children,
}) {
  return (
    <PageLayout>
      <main className="bo-auth">
        <div className="bo-auth-theme"><WorkspaceThemeToggle /></div>
        <section
          className="bo-auth-panel bo-glass-surface"
          aria-label={title || "Tài khoản Phúc Long"}
        >
          <div className="bo-brand">
            <span className="bo-brand-mark" aria-hidden="true">
              PL<span>+</span>
            </span>
            <span className="bo-brand-copy">
              <strong>{illustration.title || "Phúc Long"}</strong>
              <small>{illustration.description || "Quản lý bán hàng & kho"}</small>
            </span>
          </div>
          {header || (
            <>
              <SoftTypography component="h1" variant="h4" fontWeight="bold" mb={0.75}>
                {title}
              </SoftTypography>
              <SoftTypography component="div" variant="body2" color="text">
                {description}
              </SoftTypography>
            </>
          )}
          <div className="bo-auth-fields">{children}</div>
        </section>
      </main>
    </PageLayout>
  );
}

IllustrationLayout.propTypes = {
  header: PropTypes.node,
  title: PropTypes.string,
  description: PropTypes.node,
  children: PropTypes.node.isRequired,
  illustration: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
  }),
};
